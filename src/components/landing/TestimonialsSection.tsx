import { Star } from "lucide-react"
import { motion } from "framer-motion"

import { SectionHeading } from "@/components/landing/SectionHeading"
import { fadeInUp, staggerContainer } from "@/lib/motion"

const TESTIMONIALS = [
  {
    quote:
      "Task Farm saved my semester! I complete simple Instagram and TikTok tasks during lunch and between lectures. Within minutes of requesting payout, money drops into my Kuda account.",
    name: "Chinedu O.",
    location: "Lagos, Nigeria",
    initial: "C",
  },
  {
    quote:
      "The instant payout is 100% real. I tested an app, submitted my screenshot, got approved within 15 minutes and cashed out ₦8,500 the same evening. Best platform by far.",
    name: "Aisha B.",
    location: "Abuja, Nigeria",
    initial: "A",
  },
  {
    quote:
      "As a university student, the referral program has been a blessing. I invited my friends, they earn from tasks, and I earn a steady bonus. I didn't need any money to start.",
    name: "Oluwaseun A.",
    location: "Ibadan, Nigeria",
    initial: "O",
  },
  {
    quote:
      "I was skeptical at first, but their WhatsApp support actually responds within minutes. They helped me verify my first bank withdrawal smoothly. Very reliable and legit.",
    name: "Fatima K.",
    location: "Kano, Nigeria",
    initial: "F",
  },
  {
    quote:
      "Honestly the highest paying platform for micro-tasks online. I've tried multiple websites before, but Task Farm pays the fairest rates per task and never delays withdrawals.",
    name: "Emeka N.",
    location: "Port Harcourt, Nigeria",
    initial: "E",
  },
  {
    quote:
      "I work from home and do about 15 to 20 tasks every morning while sipping coffee. It covers my weekly grocery budget and internet data without eating into my schedule.",
    name: "Blessing T.",
    location: "Enugu, Nigeria",
    initial: "B",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative scroll-mt-16 bg-background px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title={
            <>
              Loved by <span className="text-primary">Thousands</span>
            </>
          }
          description="See what our earners are saying about Task Farm."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((item) => (
            <motion.figure
              key={item.name}
              variants={fadeInUp}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="mb-4 flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <div className="flex size-11 items-center justify-center rounded-full bg-primary font-heading font-bold text-primary-foreground">
                  {item.initial}
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.location}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
