import * as React from "react"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

export function VerifyEmailPage() {
  const [code, setCode] = React.useState(["", "", "", "", "", ""])
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])

  function handleChange(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1)
    setCode((current) => current.map((c, i) => (i === index ? digit : c)))
    if (digit && index < code.length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  return (
    <AuthLayout
      title="Verify your email"
      description="Enter the 6-digit code we sent to your inbox"
      footer={
        <>
          Didn't get a code?{" "}
          <button type="button" className="font-medium text-primary hover:underline">
            Resend code
          </button>
        </>
      }
    >
      <form
        className="flex flex-col gap-6"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex justify-between gap-2">
          {code.map((digit, index) => (
            <Input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el
              }}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              inputMode="numeric"
              maxLength={1}
              className="h-12 w-11 text-center text-lg"
            />
          ))}
        </div>

        <Button type="submit">Verify email</Button>
      </form>
    </AuthLayout>
  )
}
