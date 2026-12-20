"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import type { CountryCode } from "libphonenumber-js"

import { signUpWithPassword } from "@/lib/actions/auth"
import { useAccount } from "@/lib/account"
import { AuthFrame, Button, Field, FormError, guessCountry, Or, PhoneField, TextButton, TextLink, Who } from "./form"
import type { OAuthId } from "@/lib/oauth-providers"
import { ProviderButtons } from "./provider-buttons"
import { credentialSignIn, looksLikePhone, safeNext } from "./shared"

// Sign-up asks for something that tells people apart: an email, a phone or a linked service.
// A passkey or an authenticator alone can't, so each one made a new account; they're added
// from the account page and used to sign in.
type Method = "email" | "phone"
type Errors = Partial<Record<"firstName" | "lastName" | "address" | "phone" | "password" | "form", string>>

/**
 * Two short steps instead of one long form: services or an email or phone first, then only the
 * name and password. The address stays on screen with a way back to change it.
 */
export function SignUp({ next: rawNext, providers, art }: { next?: string; providers: OAuthId[]; art?: React.ReactNode }) {
  const next = safeNext(rawNext)
  const router = useRouter()
  const me = useAccount()
  const [step, setStep] = useState<1 | 2>(1)
  const [back, setBack] = useState(false)
  const [address, setAddress] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [country, setCountry] = useState<CountryCode>("US")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  useEffect(() => setCountry(guessCountry()), [])
  // Signed in already: nothing to do here.
  useEffect(() => {
    if (me) router.replace(next)
  }, [me, next, router])

  const method: Method = looksLikePhone(address) ? "phone" : "email"

  const toStep1 = (e: Errors = {}) => {
    setBusy(false)
    setErrors(e)
    setBack(true)
    setStep(1)
  }

  const fail = (field: string | undefined, error: string) => {
    // A taken or unusable address belongs to the first step.
    if (field === "email" || (field === "phone" && method === "email")) return toStep1({ address: error })
    setBusy(false)
    setErrors({ [field ?? "form"]: error })
  }

  const cont = (ev: React.FormEvent) => {
    ev.preventDefault()
    const a = address.trim()
    if (!a) return setErrors({ address: "Enter your email or phone number." })
    if (!looksLikePhone(a) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a)) return setErrors({ address: "That doesn't look like an email or phone number." })
    if (looksLikePhone(a)) setPhone(a)
    setErrors({})
    setStep(2)
  }

  const names = () => {
    const e: Errors = {}
    if (!firstName.trim()) e.firstName = "Add your first name."
    if (!lastName.trim()) e.lastName = "Add your last name."
    setErrors(e)
    return !e.firstName && !e.lastName
  }

  const enter = async (ticket: string) => {
    const e = await credentialSignIn("ticket", { ticket })
    if (e) return fail("form", "Your account is ready, but signing in didn't work. Sign in now.")
    return true
  }

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!names()) return
    setBusy(true)
    const r = await signUpWithPassword({ firstName, lastName, via: method, email: address.trim(), phone, country, password })
    if (!r.ok) return fail(r.field, r.error)
    if (await enter(r.ticket)) router.replace(next)
  }

  return (
    <AuthFrame
      art={art}
      title="Make a Kaaru account"
      subtitle="Save parts and pick up on any device."
      foot={
        <>
          Have an account? <TextLink href={`/sign-in${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`}>Sign in</TextLink>
          <span style={{ display: "block", marginTop: 8 }}>
            By making an account you agree to the <TextLink href="/terms-of-services">terms of service</TextLink>. What it keeps is in the{" "}
            <TextLink href="/privacy-policy">privacy policy</TextLink>.
          </span>
        </>
      }
    >
      {step === 1 ? (
        <>
          {providers.length ? (
            <>
              <ProviderButtons next={next} providers={providers} />
              <Or />
            </>
          ) : null}
          <form onSubmit={cont} noValidate style={{ display: "contents" }}>
            <Field
              label="Email or phone number"
              quietLabel
              placeholder="Email or phone number"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              autoFocus={back}
              error={errors.address}
              required
            />
            <Button type="submit" data-sound="button">
              Continue
            </Button>
          </form>
        </>
      ) : (
        <form onSubmit={submit} noValidate style={{ display: "contents" }}>
          {method === "phone" ? (
            <PhoneField country={country} onCountry={setCountry} value={phone} onChange={setPhone} error={errors.phone} />
          ) : (
            <Who value={address.trim()} onChange={() => toStep1()} />
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
            <Field label="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} autoComplete="given-name" autoFocus error={errors.firstName} required />
            <Field label="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} autoComplete="family-name" error={errors.lastName} required />
          </div>
          <Field
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            error={errors.password}
            hint="At least 8 characters."
            required
          />
          <FormError>{errors.form}</FormError>
          <Button type="submit" busy={busy} data-sound="button">
            Make my account
          </Button>
          {method === "phone" ? <TextButton onClick={() => toStep1()}>Use an email instead</TextButton> : null}
        </form>
      )}
    </AuthFrame>
  )
}
