export type Testimonial = {
  id: string
  name: string
  role: string
  quote: string
  initials: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "amara",
    name: "Amara O.",
    role: "Student, Nigeria",
    quote:
      "I complete a few tasks between classes and it covers my data and lunch money every week.",
    initials: "AO",
  },
  {
    id: "daniel",
    name: "Daniel R.",
    role: "Freelancer, Philippines",
    quote:
      "The withdrawal process is fast and the tasks are easy to fit around client work.",
    initials: "DR",
  },
  {
    id: "priya",
    name: "Priya K.",
    role: "Stay-at-home parent, India",
    quote:
      "Task Farm let me start earning again without needing a fixed schedule. Love the streak bonuses.",
    initials: "PK",
  },
]
