
const STEPS = [
  {
    step: 1,
    title: "Sign Up",
    description: "Create your free Task Farm account in just a few seconds — zero deposit or card needed.",
    highlighted: false,
  },
  {
    step: 2,
    title: "Browse & Select",
    description: "Explore our task marketplace and pick social media, app review, or survey tasks that fit your time.",
    highlighted: true,
  },
  {
    step: 3,
    title: "Complete & Submit Proof",
    description: "Follow the simple step-by-step instructions and upload your completion proof in one tap.",
    highlighted: false,
  },
  {
    step: 4,
    title: "Instant Cashout",
    description: "Watch your balance update and withdraw funds immediately to your local bank account or crypto wallet.",
    highlighted: false,
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full bg-white py-12 md:py-20 px-4 md:px-8 lg:px-16 2xl:px-[10%] dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center md:mb-16">
          <h2 className="font-heading text-3xl font-extrabold text-[#232434] sm:text-4xl md:text-5xl dark:text-white">
            A Guide to How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base font-semibold text-[#5B5E86] sm:text-lg dark:text-slate-300">
            Simple steps to get started and cash out with Task Farm
          </p>
        </div>

        {/* 4 Cards Grid - Step 2 is highlighted in vibrant primary blue like RediProfiles */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => {
            if (step.highlighted) {
              return (
                <div
                  key={step.step}
                  className="flex flex-col items-center rounded-3xl bg-[#3d4ef3] p-6 sm:p-8 text-center text-white shadow-xl shadow-[#3d4ef3]/20 transition hover:-translate-y-1.5 duration-300"
                >
                  <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-white font-heading text-xl font-bold text-[#3d4ef3] shadow-md">
                    {step.step}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-blue-50/90 font-normal">
                    {step.description}
                  </p>
                </div>
              )
            }

            return (
              <div
                key={step.step}
                className="flex flex-col items-center rounded-3xl border border-gray-100 bg-[#f6f7fe] p-6 sm:p-8 text-center shadow-xs transition hover:-translate-y-1.5 hover:shadow-md duration-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-white font-heading text-xl font-bold text-[#3d4ef3] shadow-sm dark:bg-slate-800 dark:text-white">
                  {step.step}
                </div>
                <h3 className="font-heading text-xl font-bold text-[#232434] mb-2 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5B5E86] font-medium dark:text-slate-300">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
