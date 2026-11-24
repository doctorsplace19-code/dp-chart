/**
 * FMCSA National Registry TPO API Client
 *
 * Submission endpoint (confirmed by FMCSA 2022 guidance):
 *   https://tpo-nr.fmcsa.dot.gov/
 * Fallback (legacy redirect):
 *   https://nr2.fmcsa.dot.gov/NR_MCSA5850Upload/MCSA5850Upload
 *
 * Success response: HTTP 200 + status code 902 + message "Validated/Success"
 * The URL can only be reached from a whitelisted IP address.
 * IP whitelist is managed in the FMCSA National Registry TPO profile.
 *
 * Status: PENDING_APPROVAL — awaiting FMCSA TPO application approval.
 * Once approved, set FMCSA_TPO_ID in .env (the TPO ID assigned by FMCSA).
 */

// Primary TPO submission endpoint (from FMCSA March 2022 guidance)
export const FMCSA_TPO_SUBMIT_URL =
  process.env.FMCSA_API_URL ?? "https://tpo-nr.fmcsa.dot.gov/";

// Legacy alias kept for the test-connection route
export const FMCSA_API_URL = FMCSA_TPO_SUBMIT_URL;

// TPO ID assigned by FMCSA upon approval (not the account login ID)
export const FMCSA_TPO_ID = process.env.FMCSA_TPO_ID ?? "";

// Legacy key alias (kept until FMCSA confirms what credential field they use)
export const FMCSA_API_KEY = process.env.FMCSA_API_KEY ?? FMCSA_TPO_ID;

export const FMCSA_READY =
  !!FMCSA_TPO_ID && FMCSA_TPO_ID !== "pending" && FMCSA_TPO_ID.length > 2;

// FMCSA TPO API response codes (from FMCSA Transmission Code Response Guide)
export const FMCSA_RESPONSE_CODES: Record<number, string> = {
  902: "Validated/Success",
  101: "Third Party ID does not exist in the National Registry",
  102: "Third Party not yet approved — awaiting FMCSA TPO application approval",
  103: "Third Party is deactivated",
  201: "Medical Examiner not found in National Registry",
  202: "Medical Examiner name does not match National Registry record",
  203: "Medical Examiner has not designated this TPO — examiner must log into their FMCSA account and designate WorkOccMed",
  301: "Exam date invalid (cannot be >2 years ago or future date)",
  334: "Duplicate exam — same driver, license, DOB, exam date and result already exists",
};

// ─────────────────────────────────────────────
// Types — match FMCSA National Registry schema
// ─────────────────────────────────────────────

export interface FMCSAExamPayload {
  // Examiner
  examinerNrcmeNumber: string;
  examinerNpi?: string;
  examinerFirstName: string;
  examinerLastName: string;
  examinerLicenseState: string;

  // Driver
  driverFirstName: string;
  driverLastName: string;
  driverDateOfBirth: string; // YYYY-MM-DD
  driverCdlNumber?: string;
  driverCdlState?: string;
  driverGender?: string;

  // Exam
  examDate: string; // YYYY-MM-DD
  examType: "DOT_PHYSICAL";

  // Determination
  determination: "QUALIFIED" | "QUALIFIED_WITH_WAIVER" | "DISQUALIFIED" | "INCOMPLETE";
  certifiedMonths?: 3 | 6 | 12 | 24;
  certifiedUntil?: string; // YYYY-MM-DD
  waiverNumber?: string;
  disqualifyReason?: string;

  // Vitals (optional for submission, required for record)
  heightIn?: number; // total inches
  weightLbs?: number;
  bpSystolic?: number;
  bpDiastolic?: number;

  // Drug screen
  drugScreenResult?: "NEGATIVE" | "POSITIVE" | "DILUTE" | "CANCELLED";
}

export interface FMCSASubmissionResult {
  success: boolean;
  fmcsaExaminationId?: string;
  status: "ACCEPTED" | "REJECTED" | "ERROR" | "PENDING_APPROVAL";
  message?: string;
  rejectionReason?: string;
  rawResponse?: unknown;
}

// ─────────────────────────────────────────────
// Submit exam to FMCSA National Registry
// ─────────────────────────────────────────────

export async function submitExamToFMCSA(
  payload: FMCSAExamPayload,
  xmlBody: string
): Promise<FMCSASubmissionResult> {
  if (!FMCSA_READY) {
    console.warn("[FMCSA] TPO not yet approved — submission queued for later.");
    return {
      success: false,
      status: "PENDING_APPROVAL",
      message:
        "FMCSA TPO application pending approval. Submission will be sent once approved. " +
        "Error 102 expected until FMCSA approves the WorkOccMed TPO registration.",
    };
  }

  try {
    // TPO endpoint requires XML body and whitelisted source IP (QuotaGuard proxy)
    const response = await fetch(FMCSA_TPO_SUBMIT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/xml",
        "X-TPO-ID": FMCSA_TPO_ID,
      },
      body: xmlBody,
    });

    const text = await response.text();

    // Parse FMCSA status code from response (success = 902, errors = 101–406)
    const codeMatch = text.match(/<statusCode[^>]*>(\d+)<\/statusCode>/i)
      ?? text.match(/\b(9\d{2}|[1-4]\d{2})\b/);
    const statusCode = codeMatch ? parseInt(codeMatch[1], 10) : response.status;

    if (statusCode === 902) {
      // Extract FMCSA examination ID if present
      const idMatch = text.match(/<examinationId[^>]*>([^<]+)<\/examinationId>/i);
      return {
        success: true,
        status: "ACCEPTED",
        fmcsaExaminationId: idMatch?.[1],
        message: "Submitted successfully — FMCSA responded 902 Validated/Success",
        rawResponse: text,
      };
    }

    // Map known FMCSA error codes to actionable messages
    const knownMessage = FMCSA_RESPONSE_CODES[statusCode];
    const is203 = statusCode === 203;

    return {
      success: false,
      status: "REJECTED",
      message: `FMCSA error ${statusCode}${knownMessage ? `: ${knownMessage}` : ""}`,
      rejectionReason: is203
        ? "The Medical Examiner must log into their FMCSA National Registry account and designate WorkOccMed as their Third Party Organization before exams can be submitted."
        : knownMessage ?? `HTTP ${response.status}`,
      rawResponse: text,
    };
  } catch (err) {
    return {
      success: false,
      status: "ERROR",
      message: err instanceof Error ? err.message : "Network error reaching FMCSA",
    };
  }
}

// ─────────────────────────────────────────────
// Verify practitioner NRCME status
// ─────────────────────────────────────────────

export async function verifyNRCME(nrcmeNumber: string): Promise<{
  valid: boolean;
  expiresAt?: string;
  name?: string;
  message?: string;
}> {
  if (!FMCSA_READY) {
    return {
      valid: false,
      message: "FMCSA API not configured — cannot verify NRCME status.",
    };
  }

  try {
    const response = await fetch(
      `${FMCSA_API_URL}/examiners/${encodeURIComponent(nrcmeNumber)}`,
      {
        headers: {
          Authorization: `Bearer ${FMCSA_API_KEY}`,
        },
      }
    );

    if (!response.ok) {
      return { valid: false, message: "NRCME number not found in registry." };
    }

    const data = await response.json();
    return {
      valid: true,
      expiresAt: data?.certificationExpirationDate,
      name: `${data?.firstName} ${data?.lastName}`,
    };
  } catch {
    return { valid: false, message: "Could not reach FMCSA registry." };
  }
}
