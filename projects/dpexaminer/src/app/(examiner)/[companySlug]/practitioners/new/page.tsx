import Shell from '@/components/layout/Shell'
import { BtnPrimary, BtnSecondary } from '@/components/ui/dp-table'

export default async function AddPractitionerPage({ params }: { params: Promise<{ companySlug: string }> }) {
  const { companySlug } = await params

  return (
    <Shell
      companySlug={companySlug} companyName="WorkOccMed Medical Group"
      role="COMPANY_ADMIN" pageTitle="Add Practitioner"
      pageActions={<BtnSecondary href={`/${companySlug}/practitioners`}>← Back</BtnSecondary>}
    >
      <div style={{ maxWidth: 620 }}>

        {/* Info banner */}
        <div style={{
          background: '#eff6ff', border: '1px solid #bfdbfe',
          borderRadius: 10, padding: '12px 16px', marginBottom: 16, fontSize: 12, color: '#1e40af',
        }}>
          <strong>Before adding a practitioner:</strong> They must hold a valid FMCSA NRCME certification.
          After you add them, WorkOccMed will verify their NRCME number and approve them — usually within 1 business day.
          Practitioners cannot perform DOT physicals until approved.
        </div>

        {/* FMCSA TPO Designation requirement */}
        <div style={{
          background: '#fff7ed', border: '1px solid #fed7aa',
          borderRadius: 10, padding: '14px 16px', marginBottom: 24, fontSize: 12,
        }}>
          <div style={{ fontWeight: 700, color: '#9a3412', marginBottom: 8 }}>
            Required: FMCSA TPO Designation
          </div>
          <p style={{ color: '#7c2d12', margin: '0 0 10px', lineHeight: 1.6 }}>
            Before exam results can be submitted to FMCSA, the practitioner must log into their own
            FMCSA National Registry account and designate <strong>WorkOccMed</strong> as their Third Party Organization (TPO).
            Without this step, FMCSA will reject submissions with error 203.
          </p>
          <div style={{ color: '#78350f', fontWeight: 600, marginBottom: 6 }}>Steps for the practitioner:</div>
          <ol style={{ margin: 0, paddingLeft: 18, color: '#78350f', lineHeight: 1.8 }}>
            <li>Go to <strong>nationalregistry.fmcsa.dot.gov</strong> and sign in with login.gov</li>
            <li>Navigate to <strong>My Account → Third Party Organizations</strong></li>
            <li>Select <strong>WorkOccMed LLC</strong> from the TPO list and click Designate</li>
            <li>Notify WorkOccMed once complete so exam submissions can be enabled</li>
          </ol>
        </div>

        <div style={{
          background: '#fff', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden',
        }}>
          <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>Practitioner Information</div>
            <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2 }}>An invitation email will be sent to the practitioner to set up their account.</div>
          </div>

          <form action={`/${companySlug}/practitioners`} style={{ padding: '22px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>First name *</label>
                <input type="text" placeholder="Chantal" style={inputStyle} required />
              </div>
              <div>
                <label style={labelStyle}>Last name *</label>
                <input type="text" placeholder="Simpson-Gabriel" style={inputStyle} required />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Email address *</label>
              <input type="email" placeholder="doctor@clinic.com" style={inputStyle} required />
              <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 4 }}>This is where the invitation and login link will be sent.</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>Phone number</label>
                <input type="tel" placeholder="(201) 555-0100" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Credential / Title</label>
                <select style={inputStyle}>
                  <option value="">Select…</option>
                  <option>MD</option>
                  <option>DO</option>
                  <option>PA</option>
                  <option>NP</option>
                  <option>DC</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 16, padding: '16px 18px', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', marginBottom: 12 }}>FMCSA Certification</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}>NRCME Number *</label>
                  <input type="text" placeholder="NR-0000000" style={{ ...inputStyle, fontFamily: 'monospace' }} required />
                  <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 4 }}>Found on the FMCSA National Registry</div>
                </div>
                <div>
                  <label style={labelStyle}>NRCME Expiration</label>
                  <input type="date" style={inputStyle} />
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              <div>
                <label style={labelStyle}>Start date</label>
                <input type="date" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Notes (optional)</label>
                <input type="text" placeholder="e.g. Part-time, Tuesdays only" style={inputStyle} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
              <BtnSecondary href={`/${companySlug}/practitioners`}>Cancel</BtnSecondary>
              <BtnPrimary>Send Invitation</BtnPrimary>
            </div>
          </form>
        </div>
      </div>
    </Shell>
  )
}

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 11, fontWeight: 700,
  color: 'var(--ink3)', textTransform: 'uppercase',
  letterSpacing: '.05em', marginBottom: 5,
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '8px 11px',
  border: '1px solid var(--border)', borderRadius: 7,
  fontSize: 13, color: 'var(--ink)', boxSizing: 'border-box',
  background: '#fff',
}
