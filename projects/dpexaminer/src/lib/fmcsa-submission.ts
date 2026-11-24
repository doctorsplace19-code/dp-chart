/**
 * FMCSA Submission Orchestration
 *
 * DB-aware layer that sits between an Exam record and the network
 * client in fmcsa.ts: builds the payload, generates the audit XML,
 * calls FMCSA, and writes the result + a TransmissionLog trail.
 *
 * The network call itself is a no-op until real TPO credentials are
 * configured (see fmcsa.ts FMCSA_READY) — every attempt is still
 * logged so the queue/audit trail is accurate before go-live.
 */

import { prisma } from "./prisma";
import { submitExamToFMCSA, type FMCSAExamPayload } from "./fmcsa";
import { generateFmcsaExamXml, FMCSA_XML_SCHEMA_VERSION } from "./fmcsa-xml";
import type { Prisma } from "@prisma/client";

type ExamWithRelations = Prisma.ExamGetPayload<{
  include: { driver: true; practitioner: { include: { user: true } }; company: true };
}>;

export function examToFmcsaPayload(exam: ExamWithRelations): FMCSAExamPayload {
  const { driver, practitioner } = exam;

  return {
    examinerNrcmeNumber: practitioner.nrcmeNumber ?? "",
    examinerNpi: practitioner.npi ?? undefined,
    examinerFirstName: practitioner.user.firstName,
    examinerLastName: practitioner.user.lastName,
    examinerLicenseState: practitioner.licenseState ?? "",

    driverFirstName: driver.firstName,
    driverLastName: driver.lastName,
    driverDateOfBirth: driver.dateOfBirth.toISOString().slice(0, 10),
    driverCdlNumber: driver.cdlNumber ?? undefined,
    driverCdlState: driver.cdlState ?? undefined,
    driverGender: driver.gender ?? undefined,

    examDate: exam.examDate.toISOString().slice(0, 10),
    examType: "DOT_PHYSICAL",

    determination: mapCertificateType(exam.certificateType),
    certifiedMonths: (exam.certifiedMonths as 3 | 6 | 12 | 24 | undefined) ?? undefined,
    certifiedUntil: exam.certifiedUntil?.toISOString().slice(0, 10),
    waiverNumber: exam.waiverNumber ?? undefined,
    disqualifyReason: exam.disqualifyReason ?? undefined,

    heightIn: exam.heightFt && exam.heightIn ? exam.heightFt * 12 + exam.heightIn : exam.heightIn ?? undefined,
    weightLbs: exam.weightLbs ?? undefined,
    bpSystolic: exam.bpSystolic ?? undefined,
    bpDiastolic: exam.bpDiastolic ?? undefined,

    drugScreenResult: (exam.drugScreenResult as FMCSAExamPayload["drugScreenResult"]) ?? undefined,
  };
}

function mapCertificateType(
  type: ExamWithRelations["certificateType"]
): FMCSAExamPayload["determination"] {
  switch (type) {
    case "QUALIFIED":
      return "QUALIFIED";
    case "QUALIFIED_WITH_WAIVER":
      return "QUALIFIED_WITH_WAIVER";
    case "DISQUALIFIED":
      return "DISQUALIFIED";
    default:
      return "INCOMPLETE";
  }
}

export interface ProcessSubmissionResult {
  examId: string;
  submissionId: string;
  success: boolean;
  status: string;
  message?: string;
  xmlPayload: string;
}

/**
 * Full submission lifecycle for one exam: load record, build payload,
 * generate XML, attempt transmission, persist FMCSASubmission +
 * TransmissionLog rows. Safe to call repeatedly — each call is one
 * more attempt/log entry, not a duplicate submission record.
 */
export async function processExamSubmission(examId: string): Promise<ProcessSubmissionResult> {
  const exam = await prisma.exam.findUniqueOrThrow({
    where: { id: examId },
    include: { driver: true, practitioner: { include: { user: true } }, company: true },
  });

  const payload = examToFmcsaPayload(exam);

  const xmlPayload = generateFmcsaExamXml(payload, {
    internalExamId: exam.id,
    companyName: exam.company.name,
  });

  const submission = await prisma.fMCSASubmission.upsert({
    where: { examId: exam.id },
    create: {
      examId: exam.id,
      xmlPayload,
      xmlSchemaVersion: FMCSA_XML_SCHEMA_VERSION,
      attempts: 0,
    },
    update: {
      xmlPayload,
      xmlSchemaVersion: FMCSA_XML_SCHEMA_VERSION,
    },
  });

  await prisma.transmissionLog.create({
    data: {
      submissionId: submission.id,
      event: "XML_GENERATED",
      xmlPayload,
    },
  });

  await prisma.transmissionLog.create({
    data: { submissionId: submission.id, event: "SUBMIT_ATTEMPTED" },
  });

  const result = await submitExamToFMCSA(payload, xmlPayload);

  const status = result.status as
    | "PENDING"
    | "SUBMITTED"
    | "ACCEPTED"
    | "REJECTED"
    | "ERROR"
    | "PENDING_APPROVAL";

  const dbStatus = status === "PENDING_APPROVAL" ? "PENDING" : status;

  const updated = await prisma.fMCSASubmission.update({
    where: { id: submission.id },
    data: {
      status: dbStatus,
      fmcsaExaminationId: result.fmcsaExaminationId,
      fmcsaResponseRaw: result.rawResponse ? JSON.stringify(result.rawResponse) : undefined,
      rejectionReason: result.rejectionReason,
      errorMessage: result.success ? null : result.message,
      submittedAt: result.success ? new Date() : undefined,
      acceptedAt: status === "ACCEPTED" ? new Date() : undefined,
      rejectedAt: status === "REJECTED" ? new Date() : undefined,
      attempts: { increment: 1 },
      lastAttemptAt: new Date(),
    },
  });

  await prisma.transmissionLog.create({
    data: {
      submissionId: submission.id,
      event: result.success ? "SUBMIT_SUCCEEDED" : "SUBMIT_FAILED",
      status: dbStatus,
      message: result.message,
      rawResponse: result.rawResponse ? JSON.stringify(result.rawResponse) : undefined,
    },
  });

  if (updated.status === "SUBMITTED" || updated.status === "ACCEPTED") {
    await prisma.exam.update({ where: { id: exam.id }, data: { status: "SUBMITTED" } });
  }

  return {
    examId: exam.id,
    submissionId: submission.id,
    success: result.success,
    status: dbStatus,
    message: result.message,
    xmlPayload,
  };
}
