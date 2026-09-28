import { Star } from "lucide-react"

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
    <section id="testimonials" className="w-full bg-[#171C54] py-14 md:py-24 px-4 md:px-8 lg:px-16 2xl:px-[10%] text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Badge */}
        <div className="flex items-center justify-center md:justify-start">
          <span className="inline-flex items-center rounded-full bg-blue-100/15 px-4 py-1 text-xs sm:text-sm font-semibold text-blue-300">
            Testimonial
          </span>
        </div>

        {/* Section Heading */}
        <h2 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl md:text-5xl text-center md:text-left">
          What Our Earners Say
        </h2>

        {/* Testimonials Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#1D246C80] p-6 sm:p-7 backdrop-blur-md transition hover:-translate-y-1 hover:border-[#3d4ef3]/60 duration-300"
            >
              <div>
                {/* Quote Mark & Stars */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-serif text-4xl leading-none text-[#3d4ef3]">"</span>
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-200">
                  {item.quote}
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex size-11 items-center justify-center rounded-full bg-[#3d4ef3] font-heading font-bold text-white shadow-md">
                  {item.initial}
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-white">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-300">
                    {item.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
