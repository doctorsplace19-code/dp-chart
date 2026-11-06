import Link from 'next/link'

const EFFECTIVE = 'November 1, 2026'

export const metadata = { title: 'Terms of Service — WorkOccMed Examiner' }

export default function TermsPage() {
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
          <h1 style={{ fontSize: 30, fontWeight: 800, color: '#09090b', letterSpacing: '-0.02em', marginBottom: 8 }}>Terms of Service</h1>
          <p style={{ fontSize: 14, color: '#71717a' }}>Effective date: {EFFECTIVE} · WorkOccMed LLC, 226 State Street Suite 1018, Hackensack, NJ 07601</p>
        </div>

        <Section title="1. Acceptance">
          <p>By registering for or using the WorkOccMed Examiner platform ("Platform"), you ("Clinic" or "User") agree to these Terms of Service ("Terms"). If you are registering on behalf of a clinic or organization, you represent that you have authority to bind that entity. If you do not agree, do not use the Platform.</p>
        </Section>

        <Section title="2. Eligibility">
          <p>The Platform is available to:</p>
          <ul>
            <li>FMCSA-certified Medical Examiners (MEs) with an active National Registry Number (NRN) in good standing</li>
            <li>Occupational health clinics, urgent care centers, and other healthcare organizations employing or contracting with NRCME-certified MEs</li>
            <li>Authorized administrative and front desk staff of registered clinics</li>
          </ul>
          <p style={{ marginTop: 10 }}>Accounts are reviewed within one business day of registration. WorkOccMed verifies each Medical Examiner's NRN against the FMCSA National Registry before activating examiner privileges. We reserve the right to decline or revoke access for any account that does not meet eligibility requirements or that misrepresents credentials.</p>
        </Section>

        <Section title="3. Platform Use">
          <Subsection title="Permitted Use">
            <p>The Platform may be used to document DOT physical examinations, generate MCSA-5875 and MCSA-5876 forms, transmit examination results to the FMCSA National Registry, manage driver records, and perform related occupational health administrative functions.</p>
          </Subsection>
          <Subsection title="Prohibited Use">
            <p>You may not:</p>
            <ul>
              <li>Allow any person without an active, valid NRN to authorize or submit examination results to FMCSA</li>
              <li>Enter false, fabricated, or misleading examination data</li>
              <li>Share login credentials between users</li>
              <li>Attempt to access, scrape, or reverse-engineer the Platform or its APIs</li>
              <li>Use the Platform for any purpose that violates 49 CFR Part 390, HIPAA, or applicable state law</li>
            </ul>
          </Subsection>
          <Subsection title="FMCSA Compliance">
            <p>The certifying Medical Examiner remains solely responsible for the clinical accuracy of examination findings and determinations. WorkOccMed facilitates data entry and transmission; it does not review, interpret, or validate the medical judgment of any examiner. Examiners are responsible for maintaining their NRCME certification and complying with all FMCSA requirements.</p>
          </Subsection>
        </Section>

        <Section title="4. Account Responsibilities">
          <ul>
            <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
            <li>You must notify WorkOccMed immediately at <a href="mailto:support@workoccmed.com" style={{ color: '#16a34a' }}>support@workoccmed.com</a> if you suspect unauthorized access to your account.</li>
            <li>You are responsible for all activity that occurs under your account.</li>
            <li>Accounts must be deactivated for any user who separates from your clinic. WorkOccMed is not liable for actions taken by former employees whose accounts were not deactivated.</li>
          </ul>
        </Section>

        <Section title="5. Subscription and Billing">
          <p>The Platform is offered on a subscription basis at <strong>$80 per month per active NRCME-certified Medical Examiner</strong>. Administrative staff, front desk users, and driver portal access are included at no additional charge.</p>
          <ul style={{ marginTop: 10 }}>
            <li>A 14-day free trial is available to new accounts. No credit card is required for the trial.</li>
            <li>Subscriptions are billed monthly. Billing begins at the end of the trial period.</li>
            <li>An "active examiner" is any ME account that has not been deactivated as of the billing date.</li>
            <li>You may cancel your subscription at any time. Cancellation takes effect at the end of the current billing period. No refunds are issued for partial months.</li>
            <li>WorkOccMed reserves the right to adjust pricing with 30 days' written notice to registered clinics.</li>
          </ul>
        </Section>

        <Section title="6. Data and HIPAA">
          <p>WorkOccMed acts as a HIPAA Business Associate for covered entity clinics. We handle driver examination data as protected health information (PHI) in accordance with our <Link href="/privacy" style={{ color: '#16a34a' }}>Privacy Policy</Link> and the executed Business Associate Agreement (BAA) with your clinic. A BAA is required before entering live patient data. Contact <a href="mailto:privacy@workoccmed.com" style={{ color: '#16a34a' }}>privacy@workoccmed.com</a> to execute a BAA.</p>
          <p style={{ marginTop: 10 }}>Examination records are retained for 7 years from the date of examination. Clinics may request a full data export at any time. See the Privacy Policy for complete data handling terms.</p>
        </Section>

        <Section title="7. Intellectual Property">
          <p>WorkOccMed retains all rights to the Platform, its software, design, and documentation. These Terms do not grant you any ownership interest in the Platform. Examination data you enter belongs to your clinic and the patients it concerns — WorkOccMed does not claim ownership over your clinical records.</p>
        </Section>

        <Section title="8. Uptime and Support">
          <p>WorkOccMed targets 99.9% monthly platform uptime, excluding scheduled maintenance windows announced at least 48 hours in advance. Support is available Monday–Friday, 9 AM–5 PM ET at <a href="mailto:support@workoccmed.com" style={{ color: '#16a34a' }}>support@workoccmed.com</a> or (888) 233-4567. Urgent issues (data submission failures) are addressed within 4 hours, 7 days a week.</p>
        </Section>

        <Section title="9. Limitation of Liability">
          <p>To the maximum extent permitted by law, WorkOccMed's liability for any claim arising from use of the Platform is limited to the subscription fees paid by your clinic in the 3 months preceding the claim. WorkOccMed is not liable for indirect, incidental, or consequential damages, including any regulatory action taken by FMCSA against an examiner or clinic.</p>
          <p style={{ marginTop: 10 }}>WorkOccMed does not guarantee that FMCSA will accept or approve any examination submission. FMCSA acceptance depends on the accuracy and completeness of data entered by the certifying Medical Examiner.</p>
        </Section>

        <Section title="10. Termination">
          <p>WorkOccMed may suspend or terminate your account if you violate these Terms, fail to pay subscription fees, or if your Medical Examiner's NRN becomes inactive or revoked. Upon termination, your access to the Platform ceases; examination records remain available for export for 90 days following termination and are retained per our data retention policy thereafter.</p>
        </Section>

        <Section title="11. Governing Law">
          <p>These Terms are governed by the laws of the State of New Jersey. Any disputes shall be resolved in the courts of Bergen County, New Jersey, or in binding arbitration at WorkOccMed's election.</p>
        </Section>

        <Section title="12. Changes to These Terms">
          <p>WorkOccMed may update these Terms with 14 days' written notice to registered clinics. Continued use of the Platform after the effective date of updated Terms constitutes acceptance.</p>
        </Section>

        <Section title="13. Contact">
          <div style={{ background: '#f4f4f5', borderRadius: 8, padding: '12px 16px', fontSize: 13 }}>
            <div><strong>WorkOccMed LLC</strong></div>
            <div style={{ color: '#71717a' }}>226 State Street Suite 1018, Hackensack, NJ 07601</div>
            <div style={{ marginTop: 4 }}>Email: <a href="mailto:support@workoccmed.com" style={{ color: '#16a34a' }}>support@workoccmed.com</a></div>
            <div>Phone: <a href="tel:+18882334567" style={{ color: '#16a34a' }}>(888) 233-4567</a></div>
          </div>
        </Section>

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid #e4e4e7', display: 'flex', gap: 24, fontSize: 13 }}>
          <Link href="/privacy" style={{ color: '#16a34a', textDecoration: 'none', fontWeight: 600 }}>Privacy Policy</Link>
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
