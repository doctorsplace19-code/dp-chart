import Link from 'next/link'

const EFFECTIVE = 'November 1, 2026'

export const metadata = { title: 'Privacy Policy — WorkOccMed Examiner' }

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color: '#1a1a2e' }}>

      {/* Nav */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e4e4e7', padding: '0 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, background: '#16a34a', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontWeight: 900, fontSize: 9 }}>WOM</span>
            </div>
            <span style={{ fontWeight: 800, fontSize: 15, color: '#09090b', letterSpacing: '-0.02em' }}>
              WorkOccMed<span style={{ color: '#16a34a', fontWeight: 400 }}> Examiner</span>
            </span>
          </Link>
          <Link href="/register" style={{ fontSize: 13, color: '#16a34a', fontWeight: 600, textDecoration: 'none' }}>
            Start free trial →
          </Link>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '48px 24px 80px' }}>

        <div style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#16a34a', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 10 }}>Legal</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, color: '#09090b', letterSpacing: '-0.02em', marginBottom: 8 }}>Privacy Policy</h1>
          <p style={{ fontSize: 14, color: '#71717a' }}>Effective date: {EFFECTIVE} · WorkOccMed LLC, 226 State Street Suite 1018, Hackensack, NJ 07601</p>
        </div>

        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '14px 18px', marginBottom: 36, fontSize: 13, color: '#166534', lineHeight: 1.6 }}>
          <strong>HIPAA Notice:</strong> WorkOccMed LLC is a HIPAA Business Associate for covered entity clinics using this platform. We handle driver examination data as protected health information (PHI) and maintain a Business Associate Agreement (BAA) with each clinic. To request or execute a BAA, contact <a href="mailto:privacy@workoccmed.com" style={{ color: '#16a34a' }}>privacy@workoccmed.com</a>.
        </div>

        <Section title="1. Who We Are">
          <p>WorkOccMed LLC ("WorkOccMed," "we," "us") operates the WorkOccMed Examiner platform — software that helps FMCSA-certified Medical Examiners document DOT physical examinations and transmit results to the FMCSA National Registry. We are registered with the FMCSA as a Third Party Organization (TPO) under 49 CFR Part 390.</p>
        </Section>

        <Section title="2. Information We Collect">
          <Subsection title="Clinic and Examiner Accounts">
            <p>When a clinic registers, we collect: authorized officer name, clinic name, address, phone, email, and NRCME number for each Medical Examiner. This is used to provision accounts and verify examiner credentials with the FMCSA National Registry.</p>
          </Subsection>
          <Subsection title="Driver Examination Records (PHI)">
            <p>Through use of the platform, clinics enter driver examination data, including name, date of birth, license number, medical history, examination findings, and certification determinations. This constitutes protected health information (PHI) under HIPAA and is handled accordingly.</p>
          </Subsection>
          <Subsection title="Usage Data">
            <p>We collect login timestamps, submission events, and audit logs. We do not use third-party advertising trackers on authenticated platform pages.</p>
          </Subsection>
        </Section>

        <Section title="3. How We Use Your Information">
          <ul>
            <li>To transmit examination results to the FMCSA National Registry on behalf of the certifying Medical Examiner</li>
            <li>To generate and store MCSA-5875 and MCSA-5876 forms</li>
            <li>To verify Medical Examiner NRN status against the FMCSA National Registry</li>
            <li>To provide customer support and respond to technical issues</li>
            <li>To meet our legal obligations under HIPAA, 49 CFR Part 390, and applicable state law</li>
            <li>To bill for subscription services</li>
          </ul>
          <p style={{ marginTop: 12 }}>We do not sell your data or driver PHI to any third party. We do not use driver examination records for advertising, analytics resale, or any purpose outside the clinical and regulatory functions described above.</p>
        </Section>

        <Section title="4. Data Security">
          <ul>
            <li>All data is transmitted over TLS 1.3 (minimum TLS 1.2). Unencrypted connections are rejected.</li>
            <li>Driver examination data is stored in a managed PostgreSQL database with AES-256 encryption at rest, hosted on AWS us-east-1 (Neon, SOC 2 Type II certified).</li>
            <li>Application hosting is provided by Vercel (SOC 2 Type II certified).</li>
            <li>Access is role-based. Only authenticated users with an active role at a registered clinic can access that clinic's records.</li>
            <li>Passwords are hashed with bcrypt (minimum cost factor 12). Multi-factor authentication is available for all accounts.</li>
            <li>Critical security vulnerabilities are patched within 72 hours of disclosure.</li>
          </ul>
        </Section>

        <Section title="5. Data Retention">
          <p>Examination records are retained for a minimum of <strong>7 years</strong> from the date of examination, consistent with FMCSA and HIPAA requirements. After the retention period, records are securely deleted with a logged audit record of the deletion.</p>
          <p style={{ marginTop: 10 }}>Clinic account data is retained for the duration of the subscription plus 7 years, or as otherwise required by law.</p>
        </Section>

        <Section title="6. Your Rights and Data Export">
          <p>Clinics and Medical Examiners have the right to:</p>
          <ul>
            <li>Request a complete export of all examination records associated with their account in PDF and JSON format</li>
            <li>Correct inaccurate account information at any time</li>
            <li>Request deletion of account data (subject to retention obligations for FMCSA-submitted records)</li>
            <li>Receive a copy of the Business Associate Agreement governing PHI handling</li>
          </ul>
          <p style={{ marginTop: 10 }}>Exports are provided within 5 business days of a written request to <a href="mailto:privacy@workoccmed.com" style={{ color: '#16a34a' }}>privacy@workoccmed.com</a>.</p>
        </Section>

        <Section title="7. Business Associate Agreement (BAA)">
          <p>Clinics that are HIPAA covered entities (or business associates of covered entities) and use this platform to create, receive, maintain, or transmit driver PHI are entitled to a signed BAA with WorkOccMed LLC prior to entering live patient data. To request a BAA, email <a href="mailto:privacy@workoccmed.com" style={{ color: '#16a34a' }}>privacy@workoccmed.com</a>. We will execute and return a signed BAA within 2 business days.</p>
        </Section>

        <Section title="8. Breach Notification">
          <p>In the event of a confirmed breach of unsecured PHI, WorkOccMed will notify affected individuals within 60 calendar days and the FMCSA National Registry within 72 hours, consistent with our HIPAA obligations and TPO policies. Affected clinics and Medical Examiners will be notified by email within 48 hours of breach confirmation.</p>
        </Section>

        <Section title="9. Subprocessors">
          <p>We use the following subprocessors to deliver the platform:</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginTop: 8 }}>
            <thead>
              <tr style={{ background: '#f4f4f5' }}>
                <th style={{ textAlign: 'left', padding: '8px 10px', border: '1px solid #e4e4e7', fontWeight: 700 }}>Provider</th>
                <th style={{ textAlign: 'left', padding: '8px 10px', border: '1px solid #e4e4e7', fontWeight: 700 }}>Purpose</th>
                <th style={{ textAlign: 'left', padding: '8px 10px', border: '1px solid #e4e4e7', fontWeight: 700 }}>Location</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Vercel', 'Application hosting', 'US'],
                ['Neon (AWS us-east-1)', 'Database hosting', 'US'],
                ['Stripe', 'Subscription billing', 'US'],
              ].map(([p, u, l]) => (
                <tr key={p}>
                  <td style={{ padding: '7px 10px', border: '1px solid #e4e4e7' }}>{p}</td>
                  <td style={{ padding: '7px 10px', border: '1px solid #e4e4e7', color: '#71717a' }}>{u}</td>
                  <td style={{ padding: '7px 10px', border: '1px solid #e4e4e7', color: '#71717a' }}>{l}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ marginTop: 10 }}>Stripe processes billing data only; it does not have access to driver PHI or examination records.</p>
        </Section>

        <Section title="10. Changes to This Policy">
          <p>We will post any material changes to this policy at this URL and notify registered clinics by email at least 14 days before changes take effect. Continued use of the platform after the effective date constitutes acceptance of the revised policy.</p>
        </Section>

        <Section title="11. Contact">
          <p>Privacy questions, BAA requests, and data export requests:</p>
          <div style={{ marginTop: 10, background: '#f4f4f5', borderRadius: 8, padding: '12px 16px', fontSize: 13 }}>
            <div><strong>WorkOccMed LLC</strong></div>
            <div style={{ color: '#71717a' }}>226 State Street Suite 1018, Hackensack, NJ 07601</div>
            <div style={{ marginTop: 4 }}>Email: <a href="mailto:privacy@workoccmed.com" style={{ color: '#16a34a' }}>privacy@workoccmed.com</a></div>
            <div>Phone: <a href="tel:+18882334567" style={{ color: '#16a34a' }}>(888) 233-4567</a></div>
          </div>
        </Section>

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid #e4e4e7', display: 'flex', gap: 24, fontSize: 13 }}>
          <Link href="/terms" style={{ color: '#16a34a', textDecoration: 'none', fontWeight: 600 }}>Terms of Service</Link>
          <Link href="/" style={{ color: '#71717a', textDecoration: 'none' }}>Home</Link>
          <Link href="/login" style={{ color: '#71717a', textDecoration: 'none' }}>Sign in</Link>
        </div>

      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700, color: '#09090b', marginBottom: 12, paddingBottom: 8, borderBottom: '1px solid #e4e4e7' }}>{title}</h2>
      <div style={{ fontSize: 14, color: '#374151', lineHeight: 1.7 }}>{children}</div>
    </div>
  )
}

function Subsection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#09090b', marginBottom: 5 }}>{title}</div>
      <div>{children}</div>
    </div>
  )
}
