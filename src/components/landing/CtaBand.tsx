import { Link } from "react-router-dom"
import { ArrowRight, Sparkles } from "lucide-react"

export function CtaBand() {
  return (
    <section className="w-full bg-white py-10 md:py-16 px-4 md:px-8 lg:px-16 2xl:px-[10%] dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-[#171C54] p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl md:flex-row md:text-left">
          {/* Text Content */}
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-300 backdrop-blur-xs">
              <Sparkles className="size-3.5" />
              <span>Instant Setup & Free Access</span>
            </div>
            <h2 className="font-heading text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Create an Account Today.
            </h2>
            <p className="mt-2 text-base text-slate-200 sm:text-lg">
              Start completing verified micro-tasks and cash out your first rewards within hours. Contact us with any questions.
            </p>
          </div>

          {/* Action Pill Buttons */}
          <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
            <Link
              to="/login"
              className="flex items-center justify-center rounded-full border-2 border-white bg-transparent px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white hover:text-[#171C54]"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 rounded-full bg-[#3d4ef3] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#3d4ef3]/30 transition hover:bg-blue-700"
            >
              <span>Signup Free</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
