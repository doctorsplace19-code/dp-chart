export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { FMCSA_TPO_SUBMIT_URL, FMCSA_TPO_ID, FMCSA_READY } from '@/lib/fmcsa'
import { ProxyAgent, fetch as undiciFetch } from 'undici'

/**
 * GET /api/fmcsa/test-connection
 * Checks reachability of the FMCSA TPO submission endpoint through the
 * QuotaGuard proxy. Reports which outbound IP was used so it can be
 * confirmed against the FMCSA whitelist (52.73.143.252 / 52.54.159.237).
 */
export async function GET() {
  const proxyUrl = process.env.QUOTAGUARD_URL
  const proxyConfigured = !!proxyUrl

  let proxyAgent: ProxyAgent | undefined
  let proxyError: string | null = null
  if (proxyUrl) {
    try {
      proxyAgent = new ProxyAgent(proxyUrl.trim())
    } catch (err) {
      proxyError = err instanceof Error ? err.message : String(err)
    }
  }

  // Use undici's own fetch when routing through the proxy (global fetch ignores dispatcher)
  const fetchFn = proxyAgent ? undiciFetch : fetch

  // Also hit an IP-echo service so we can confirm the outbound IP
  let outboundIp: string | null = null
  try {
    const ipRes = await fetchFn('https://api.ipify.org?format=json', {
      signal: AbortSignal.timeout(6000),
      // @ts-expect-error -- undici dispatcher
      ...(proxyAgent ? { dispatcher: proxyAgent } : {}),
    })
    const ipData = await ipRes.json() as { ip?: string }
    outboundIp = ipData.ip ?? null
  } catch {}

  // Probe the TPO endpoint
  let tpoStatus: number | null = null
  let tpoReachable = false
  try {
    const res = await fetchFn(FMCSA_TPO_SUBMIT_URL, {
      method: 'GET',
      signal: AbortSignal.timeout(8000),
      // @ts-expect-error -- undici dispatcher
      ...(proxyAgent ? { dispatcher: proxyAgent } : {}),
    })
    tpoStatus = res.status
    tpoReachable = res.status < 500
  } catch {}

  const whitelistedIps = ['52.73.143.252', '52.54.159.237']
  const ipIsWhitelisted = outboundIp ? whitelistedIps.includes(outboundIp) : null

  return NextResponse.json({
    tpoId: FMCSA_TPO_ID || '(not set)',
    tpoReady: FMCSA_READY,
    tpoEndpoint: FMCSA_TPO_SUBMIT_URL,
    tpoHttpStatus: tpoStatus,
    tpoReachable,
    proxy: {
      configured: proxyConfigured,
      agentCreated: !!proxyAgent,
      agentError: proxyError,
      outboundIp,
      isWhitelisted: ipIsWhitelisted,
      expectedIps: whitelistedIps,
    },
  })
}
