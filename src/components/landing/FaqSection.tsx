import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

import { SectionHeading } from "@/components/landing/SectionHeading"
import { cn } from "@/lib/utils"

const FAQS = [
  {
    q: "Is it completely free to start earning on Task Farm?",
    a: "Yes! Task Farm is 100% free to join. We never charge sign-up fees, activation fees, or monthly subscription fees. Simply register your account, select an available task, and start earning immediately.",
  },
  {
    q: "How long does it take to receive my withdrawal after requesting it?",
    a: "Withdrawals are processed instantly to within 15 minutes. Whether you are cashing out directly to your local bank account (GTBank, Kuda, Zenith, Access, etc.) or cryptocurrency wallet, your funds arrive without unnecessary delays.",
  },
  {
    q: "What types of tasks are available on Task Farm?",
    a: "We offer hundreds of verified tasks daily across Instagram, TikTok, YouTube, X (Twitter), Facebook, and mobile app stores. You get paid for following accounts, liking posts, leaving constructive comments, downloading apps, and answering quick surveys.",
  },
  {
    q: "How do I submit proof that I completed a task?",
    a: "Each task comes with clear instructions. Once you perform the action, take a quick screenshot or input your social media username and click 'Submit Proof'. Our automated AI and verification team validates submissions within minutes.",
  },
  {
    q: "Can I earn extra money by inviting friends?",
    a: "Yes! With our Zero-Capital Referral Program, you receive an affiliate link to share with friends, family, or social followers. You earn lifetime commission percentages on every approved task they complete.",
  },
  {
    q: "What happens if my task submission gets rejected?",
    a: "If a submission is marked invalid and you followed the guidelines, you can request an instant review through our ticket system. Our 24/7 dispute resolution team manually checks your screenshot and credits your wallet if valid.",
  },
  {
    q: "What is the minimum withdrawal amount?",
    a: "Our minimum withdrawal is just ₦1,000. You never need to accumulate massive balances before you can enjoy your hard-earned money.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  return (
    <section id="faq" className="relative scroll-mt-16 bg-muted/40 px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          title={
            <>
              Frequently Asked <span className="text-primary">Questions</span>
            </>
          }
          description="Quick answers to what new and active earners ask most."
        />

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.q}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-card shadow-xs transition-colors",
                  isOpen ? "border-primary/40" : "border-border hover:border-primary/30"
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading text-base font-bold text-foreground sm:text-lg"
                  >
                    {faq.q}
                    <ChevronDown
                      className={cn(
                        "size-5 shrink-0 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180 text-primary"
                      )}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
