import { motion } from "framer-motion"
import { Star, Quote, CheckCircle2 } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { Card } from "@/components/ui/Card"
import { TESTIMONIALS } from "@/data/Testimonials"
import { staggerContainer, fadeInUp } from "@/lib/motion"

// Gradient presets for avatars
const AVATAR_GRADIENS = [
  "bg-gradient-to-tr from-primary to-emerald-400 text-primary-foreground",
  "bg-gradient-to-tr from-blue-500 to-indigo-400 text-white",
  "bg-gradient-to-tr from-amber-500 to-pink-500 text-white",
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative mx-auto max-w-6xl px-6 py-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 -z-10 h-72 w-72 rounded-full bg-primary/[0.02] blur-[80px]" />
      <div className="absolute bottom-10 right-10 -z-10 h-72 w-72 rounded-full bg-emerald-500/[0.02] blur-[80px]" />

      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
          Reviews
        </span>
        <h2 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl tracking-tight text-foreground">
          Loved by workers worldwide
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          Real people, earning real money, in their own time.
        </p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3"
      >
        {TESTIMONIALS.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="group h-full"
          >
            <Card className="relative h-full overflow-hidden rounded-3xl border border-border/60 bg-card/45 p-6 shadow-sm backdrop-blur-xs transition-all duration-300 hover:border-primary/50 hover:bg-card/85 hover:shadow-xl">
              {/* Giant quote mark in background */}
              <Quote className="absolute right-6 top-6 size-12 text-foreground/[0.03] transition-colors duration-300 group-hover:text-primary/5 -z-10" />

              {/* Star Rating */}
              <div className="flex gap-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4.5 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground italic">
                "{testimonial.quote}"
              </p>

              {/* User Bio */}
              <div className="mt-8 flex items-center gap-3">
                <Avatar className="size-11 border border-border/50 shadow-inner">
                  <AvatarFallback className={AVATAR_GRADIENS[index % AVATAR_GRADIENS.length]}>
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-foreground">{testimonial.name}</p>
                    <div className="flex items-center gap-0.5 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="size-2.5 text-emerald-500" />
                      <span>Verified</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
