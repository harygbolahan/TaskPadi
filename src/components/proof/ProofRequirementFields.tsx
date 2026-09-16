import { Upload } from "lucide-react"

import { Input } from "@/components/ui/Input"
import type { ProofRequirement } from "@/lib/api/assignments"
import type { ProofFormValue } from "@/hooks/useProofSubmission"

interface ProofRequirementFieldsProps {
  requirements: ProofRequirement[]
  values: Record<number, ProofFormValue>
  onChange: (index: number, value: Partial<ProofFormValue>) => void
}

export function ProofRequirementFields({ requirements, values, onChange }: ProofRequirementFieldsProps) {
  return (
    <div className="space-y-4">
      {requirements.map((req, index) => (
        <div key={index} className="space-y-1.5">
          <label className="text-xs font-bold text-foreground">
            {req.label ?? req.kind}
            {req.required && <span className="ml-1 text-rose-500">*</span>}
            {req.hint && <span className="ml-1.5 font-normal text-muted-foreground">— {req.hint}</span>}
          </label>

          {req.kind === "SCREENSHOT" ? (
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border/80 bg-muted/30 p-6 text-center transition-colors hover:border-primary/50 hover:bg-muted/50">
              <Upload className="size-6 text-primary" />
              <span className="text-xs font-semibold text-foreground">
                {values[index]?.file?.name ?? "Click to upload screenshot"}
              </span>
              <span className="text-[10px] text-muted-foreground">PNG, JPG, or WEBP</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onChange(index, { file: e.target.files?.[0] ?? null })}
              />
            </label>
          ) : req.kind === "URL" ? (
            <Input
              placeholder="https://…"
              value={values[index]?.url_value ?? ""}
              onChange={(e) => onChange(index, { url_value: e.target.value })}
              className="h-10 rounded-xl border-border/60 bg-muted/30 text-xs"
            />
          ) : (
            <Input
              placeholder="Enter required proof details…"
              value={values[index]?.text_value ?? ""}
              onChange={(e) => onChange(index, { text_value: e.target.value })}
              className="h-10 rounded-xl border-border/60 bg-muted/30 text-xs"
            />
          )}
        </div>
      ))}
    </div>
  )
}
