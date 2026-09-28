import * as React from "react"
import { ChevronDown, ShieldCheck, CheckCircle2, Lock, HelpCircle } from "lucide-react"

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
  const [openIndex, setOpenIndex] = React.useState<number>(0)

  return (
    <section id="faq" className="w-full bg-white py-12 md:py-24 px-4 md:px-8 lg:px-16 2xl:px-[10%] dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Visual Trust Card / Illustration (Col 5) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-gray-100 bg-linear-to-b from-[#E8EEFF] to-blue-50/50 p-8 sm:p-10 shadow-lg dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[#3d4ef3] text-white shadow-lg shadow-[#3d4ef3]/30">
                <HelpCircle className="size-7" />
              </div>

              <h3 className="mt-6 font-heading text-2xl font-extrabold text-[#232434] sm:text-3xl dark:text-white">
                Everything you need to know about earning
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5B5E86] dark:text-slate-300">
                Have questions before you begin? We believe in 100% transparency. Here is how Task Farm protects your time, verifies tasks, and delivers instant payouts.
              </p>

              {/* Safety Badges list */}
              <div className="mt-8 space-y-3.5 border-t border-blue-200/60 pt-6 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="flex size-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <CheckCircle2 className="size-4" />
                  </div>
                  <span className="text-xs font-bold text-[#232434] dark:text-white">
                    100% Free Registration & Zero Hidden Fees
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-7 items-center justify-center rounded-full bg-[#3d4ef3]/15 text-[#3d4ef3]">
                    <ShieldCheck className="size-4" />
                  </div>
                  <span className="text-xs font-bold text-[#232434] dark:text-white">
                    Strict Anti-Fraud & Fair Payout Guarantee
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-7 items-center justify-center rounded-full bg-blue-500/15 text-blue-600">
                    <Lock className="size-4" />
                  </div>
                  <span className="text-xs font-bold text-[#232434] dark:text-white">
                    Bank-Grade SSL & Encrypted Wallet Transactions
                  </span>
                </div>
              </div>

              {/* Support prompt */}
              <div className="mt-8 rounded-2xl bg-white p-4 shadow-xs dark:bg-slate-800">
                <p className="text-xs font-bold text-[#232434] dark:text-white">
                  Still have questions?
                </p>
                <p className="mt-0.5 text-xs text-[#5B5E86] dark:text-slate-400">
                  Our live support agents on WhatsApp and Telegram are online 24/7.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Q&A Accordion (Col 7) */}
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl font-extrabold text-[#232434] sm:text-4xl md:text-5xl dark:text-white">
              Questions & Answers
            </h2>
            <p className="mt-3 text-base font-semibold text-[#5B5E86] dark:text-slate-300">
              Find answers to the most common questions asked by new and active earners.
            </p>

            <div className="mt-8 space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index

                if (isOpen) {
                  return (
                    <div
                      key={faq.q}
                      className="rounded-2xl bg-[#3d4ef3] p-5 sm:p-6 text-white shadow-xl shadow-[#3d4ef3]/20 transition-all duration-300 cursor-pointer"
                      onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-heading text-base sm:text-lg font-bold">
                          {faq.q}
                        </h3>
                        <ChevronDown className="size-5 shrink-0 rotate-180 transition-transform duration-200" />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-blue-50/95">
                        {faq.a}
                      </p>
                    </div>
                  )
                }

                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition hover:border-[#3d4ef3]/40 hover:bg-[#F8F9FF] duration-200 cursor-pointer dark:border-slate-800 dark:bg-slate-900"
                    onClick={() => setOpenIndex(index)}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-heading text-base font-bold text-[#232434] dark:text-white">
                        {faq.q}
                      </h3>
                      <ChevronDown className="size-5 shrink-0 text-gray-500 transition-transform duration-200 dark:text-gray-400" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
