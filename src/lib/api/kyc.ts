import { apiRequest, getStoredToken } from "@/lib/apiClient"

export type KycStatus = "PENDING" | "APPROVED" | "REJECTED"

export interface KycSummary {
  uuid: string
  status: KycStatus
  rejection_reason: string | null
  submitted_at: string | null
  reviewed_at: string | null
}

export interface KycUploadTicket {
  key: string
  upload_url: string
  method: string
  headers: Record<string, string>
  expires_at: string
}

function getUploadUrl(): Promise<KycUploadTicket> {
  return apiRequest<KycUploadTicket>("/me/kyc/upload-url", { method: "POST" })
}

async function uploadDocument(ticket: KycUploadTicket, file: File): Promise<void> {
  const token = getStoredToken()
  const response = await fetch(ticket.upload_url, {
    method: ticket.method,
    headers: {
      ...ticket.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: file,
  })

  if (!response.ok) {
    throw new Error("Document upload failed. Please try again.")
  }
}

function submitKyc(idType: string, idNumber: string, documentKey: string): Promise<KycSummary> {
  return apiRequest<KycSummary>("/me/kyc", {
    method: "POST",
    body: { id_type: idType, id_number: idNumber, document_key: documentKey },
  })
}

function getKycStatus(): Promise<KycSummary | null> {
  return apiRequest<KycSummary | null>("/me/kyc")
}

export const kycApi = { getUploadUrl, uploadDocument, submitKyc, getKycStatus }
