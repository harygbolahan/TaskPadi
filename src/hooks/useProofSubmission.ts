import * as React from "react"

import { tasksApi } from "@/lib/api/tasks"
import { assignmentsApi, type Assignment, type ProofItemInput, type ProofRequirement } from "@/lib/api/assignments"

export interface ProofFormValue {
  text_value?: string
  url_value?: string
  file?: File | null
}

const DEFAULT_REQUIREMENT: ProofRequirement = {
  kind: "SCREENSHOT",
  required: true,
  label: "Screenshot",
  hint: null,
}

/** Shared proof-collection + submit flow used by both MyTasksPage and TaskDrawer. */
export function useProofSubmission(assignment: Assignment | null) {
  const [proofValues, setProofValues] = React.useState<Record<number, ProofFormValue>>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const proofRequirements = assignment?.task?.proof_requirements?.length
    ? assignment.task.proof_requirements
    : [DEFAULT_REQUIREMENT]

  const setProofValue = (index: number, value: Partial<ProofFormValue>) => {
    setProofValues((prev) => ({ ...prev, [index]: { ...prev[index], ...value } }))
  }

  const canSubmit = proofRequirements.every((req, index) => {
    if (!req.required) return true
    const value = proofValues[index]
    if (req.kind === "SCREENSHOT") return !!value?.file
    if (req.kind === "TEXT") return !!value?.text_value
    if (req.kind === "URL") return !!value?.url_value
    return true
  })

  const submitProof = async () => {
    if (!assignment?.task) return
    setIsSubmitting(true)

    try {
      const items: ProofItemInput[] = []

      for (let index = 0; index < proofRequirements.length; index++) {
        const req = proofRequirements[index]
        const value = proofValues[index]

        if (req.kind === "SCREENSHOT") {
          if (!value?.file) continue
          const ticket = await tasksApi.requestProofUploadUrl(assignment.task.uuid)
          await tasksApi.uploadProofFile(ticket, value.file)
          items.push({ kind: "SCREENSHOT", s3_key: ticket.s3_key })
        } else if (req.kind === "TEXT" && value?.text_value) {
          items.push({ kind: "TEXT", text_value: value.text_value })
        } else if (req.kind === "URL" && value?.url_value) {
          items.push({ kind: "URL", url_value: value.url_value })
        }
      }

      await assignmentsApi.submitProof(assignment.uuid, items)
    } finally {
      setIsSubmitting(false)
    }
  }

  return { proofRequirements, proofValues, setProofValue, canSubmit, isSubmitting, submitProof }
}
