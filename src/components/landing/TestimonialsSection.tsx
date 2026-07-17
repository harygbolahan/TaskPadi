import { motion } from "framer-motion"
import { Star } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { Card } from "@/components/ui/Card"
import { TESTIMONIALS } from "@/data/Testimonials"
import { staggerContainer, fadeInUp } from "@/lib/motion"

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">Loved by workers worldwide</h2>
        <p className="mt-3 text-muted-foreground">
          Real people, earning real money, in their own time.
        </p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {TESTIMONIALS.map((testimonial) => (
          <motion.div key={testimonial.id} variants={fadeInUp} whileHover={{ y: -4 }}>
            <Card className="h-full rounded-2xl p-6 transition-shadow hover:shadow-lg">
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                "{testimonial.quote}"
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{testimonial.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
