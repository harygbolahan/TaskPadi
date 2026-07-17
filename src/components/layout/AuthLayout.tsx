import { Link } from "react-router-dom"

import { Card } from "@/components/ui/Card"
import { ThemeToggle } from "@/components/ThemeToggle"

export function AuthLayout({
  title,
  description,
  children,
  footer,
}: {
  title: string
  description: string
  children: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <div className="relative flex min-h-svh items-center justify-center bg-muted/30 px-6 py-12">
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm">
        <Link
          to="/"
          className="mb-6 flex items-center justify-center font-heading text-lg font-semibold"
        >
          Task Farm
        </Link>

        <Card className="rounded-2xl p-6">
          <div className="mb-6 text-center">
            <h1 className="text-xl font-semibold">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>

          {children}
        </Card>

        {footer ? (
          <p className="mt-4 text-center text-sm text-muted-foreground">{footer}</p>
        ) : null}
      </div>
    </div>
  )
}
