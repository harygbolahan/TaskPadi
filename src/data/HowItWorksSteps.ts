import type { LucideIcon } from "lucide-react"
import { UserPlus, Search, CheckCircle2, Banknote } from "lucide-react"

export type HowItWorksStep = {
  step: number
  title: string
  description: string
  icon: LucideIcon
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: "Sign up",
    description: "Create your free account in under a minute — no experience needed.",
    icon: UserPlus,
  },
  {
    step: 2,
    title: "Browse tasks",
    description: "Pick from hundreds of tasks matched to your interests and platforms.",
    icon: Search,
  },
  {
    step: 3,
    title: "Complete & submit proof",
    description: "Follow the instructions, do the task, and upload your proof of completion.",
    icon: CheckCircle2,
  },
  {
    step: 4,
    title: "Get paid",
    description: "Once approved, your reward lands in your wallet — ready to withdraw.",
    icon: Banknote,
  },
]
