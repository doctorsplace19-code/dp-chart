import { signIn } from '@/auth'
import { AuthError } from 'next-auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'

async function handleLogin(formData: FormData) {
  'use server'
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/admin',
    })
  } catch (err) {
    if (err instanceof AuthError) {
      redirect(`/admin/login?error=Invalid+email+or+password`)
    }
    throw err
  }
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams
  const error = params?.error

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0e2f52',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 20,
    }}>
      <div style={{ width: '100%', maxWidth: 380 }}>

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 40, height: 40, background: '#fff',
              borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ color: '#0e2f52', fontWeight: 900, fontSize: 11 }}>WOM</span>
            </div>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em' }}>
              WorkOccMed<span style={{ color: '#4ade80', fontWeight: 400 }}> Admin</span>
            </span>
          </div>
          <p style={{ color: 'rgba(255,255,255,.45)', fontSize: 13, margin: 0 }}>
            WorkOccMed LLC — Platform Administration
          </p>
        </div>

        <div style={{
          background: '#fff', borderRadius: 14, padding: '28px 28px 24px',
          boxShadow: '0 20px 60px rgba(0,0,0,.4)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: '#16a34a',
              boxShadow: '0 0 0 3px rgba(22,163,74,.2)',
            }} />
            <div style={{ fontSize: 16, fontWeight: 700, color: '#0e2f52' }}>
              Administrator sign-in
            </div>
          </div>

          {error && (
            <div style={{
              background: '#fef2f2', border: '1px solid #fca5a5',
              borderRadius: 7, padding: '8px 12px',
              fontSize: 13, color: '#dc2626', marginBottom: 14,
            }}>
              {decodeURIComponent(error)}
            </div>
          )}

          <form action={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{
                display: 'block', fontSize: 11, fontWeight: 700, color: '#455272',
                textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6,
              }}>
                Email address
              </label>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="admin@workoccmed.com"
                style={{
                  width: '100%', padding: '9px 12px',
                  border: '1px solid #d4dbe8',
                  borderRadius: 7, fontSize: 13, color: '#0e2f52', boxSizing: 'border-box',
                }}
              />
            </div>

            <div>
              <label style={{
                display: 'block', fontSize: 11, fontWeight: 700, color: '#455272',
                textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6,
              }}>
                Password
              </label>
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
                style={{
                  width: '100%', padding: '9px 12px',
                  border: '1px solid #d4dbe8',
                  borderRadius: 7, fontSize: 13, color: '#0e2f52', boxSizing: 'border-box',
                }}
              />
            </div>

            <button type="submit" style={{
              width: '100%', background: '#0e2f52', color: '#fff', border: 'none',
              borderRadius: 8, padding: '10px 0', fontSize: 13, fontWeight: 700,
              cursor: 'pointer', marginTop: 4, letterSpacing: '.01em',
            }}>
              Sign In to Admin
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,.25)', marginTop: 24 }}>
          Not an administrator?{' '}
          <Link href="/login" style={{ color: 'rgba(255,255,255,.5)', fontWeight: 600, textDecoration: 'none' }}>
            Clinic / Examiner sign-in
          </Link>
        </p>
        <p style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,.15)', marginTop: 8 }}>
          © WorkOccMed LLC · Restricted access
        </p>
      </div>
    </div>
  )
}
