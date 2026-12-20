"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { startAuthentication } from "@simplewebauthn/browser"

import { passkeySignInOptions } from "@/lib/actions/auth"
import { useAccount } from "@/lib/account"
import { ANY_UNLOCK, deviceUnlock, type Unlock } from "@/lib/device-passkey"
import { AuthFrame, Button, Field, FormError, Or, TextButton, TextLink, Who } from "./form"
import type { OAuthId } from "@/lib/oauth-providers"
import { oauthMessage, ProviderButtons } from "./provider-buttons"
import { credentialSignIn, passkeyError, passkeysWork, safeNext } from "./shared"
import { guessCountry } from "./form"

/**
 * Two short steps: services, a passkey or an address first; then the password (or an
 * authenticator code) for that address, shown with a way back to change it.
 */
export function SignIn({ next: rawNext, error: oauthError, provider, providers, art }: { next?: string; error?: string; provider?: string; providers: OAuthId[]; art?: React.ReactNode }) {
  const next = safeNext(rawNext)
  const router = useRouter()
  const me = useAccount()
  const [step, setStep] = useState<1 | 2>(1)
  const [back, setBack] = useState(false)
  const [withCode, setWithCode] = useState(false)
  const [identifier, setIdentifier] = useState("")
  const [password, setPassword] = useState("")
  const [code, setCode] = useState("")
  const [busy, setBusy] = useState<"passkey" | "form" | null>(null)
  const [error, setError] = useState<string | null>(() => oauthMessage(oauthError, provider))
  const [canPasskey, setCanPasskey] = useState(false)
  const [unlock, setUnlock] = useState<Unlock>(ANY_UNLOCK)

  useEffect(() => {
    setCanPasskey(passkeysWork())
    setUnlock(deviceUnlock())
  }, [])
  useEffect(() => {
    if (me) router.replace(next)
  }, [me, next, router])

  const done = (e: string | null) => {
    setBusy(null)
    if (e) setError(e)
    else router.replace(next)
  }

  const withPasskey = async () => {
    setError(null)
    setBusy("passkey")
    try {
      const options = await passkeySignInOptions()
      const response = await startAuthentication({ optionsJSON: options })
      done(await credentialSignIn("passkey", { response: JSON.stringify(response) }))
    } catch (e) {
      done(passkeyError(e))
    }
  }

  const cont = (e: React.FormEvent) => {
    e.preventDefault()
    if (!identifier.trim()) return setError("Enter your email, phone number or username.")
    setError(null)
    setStep(2)
  }

  const change = () => {
    setError(null)
    setPassword("")
    setCode("")
    setBack(true)
    setStep(1)
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setBusy("form")
    const country = guessCountry()
    if (withCode) done(await credentialSignIn("totp", { identifier, code, country }))
    else done(await credentialSignIn("password", { identifier, password, country }))
  }

  return (
    <AuthFrame
      art={art}
      title="Sign in to Kaaru"
      subtitle="Your saved parts, folders and settings follow you to any device."
      foot={
        <>
          New here? <TextLink href={`/sign-up${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`}>Make an account</TextLink>
          <span style={{ display: "block", marginTop: 8 }}>
            <TextLink href="/terms-of-services">Terms</TextLink> · <TextLink href="/privacy-policy">Privacy policy</TextLink>
          </span>
        </>
      }
    >
      {step === 1 ? (
        <>
          <ProviderButtons
            next={next}
            providers={providers}
            lead={
              canPasskey ? (
                <Button kind="quiet" icon={unlock.icon} busy={busy === "passkey"} disabled={busy !== null} onClick={withPasskey} data-sound="button">
                  Continue with {unlock.label}
                </Button>
              ) : null
            }
          />
          {providers.length || canPasskey ? <Or /> : null}
          <form onSubmit={cont} noValidate style={{ display: "contents" }}>
            <Field
              label="Email, phone number or username"
              quietLabel
              placeholder="Email, phone number or username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              autoComplete="username webauthn"
              autoCapitalize="none"
              spellCheck={false}
              autoFocus={back}
              required
            />
            <FormError>{error}</FormError>
            <Button type="submit" data-sound="button">
              Continue
            </Button>
          </form>
        </>
      ) : (
        <form onSubmit={submit} noValidate style={{ display: "contents" }}>
          {/* Password managers pair the saved password with this address. */}
          <input type="text" name="username" autoComplete="username" value={identifier} readOnly hidden />
          <Who value={identifier.trim()} onChange={change} />
          {withCode ? (
            <Field
              key="code"
              label="Code from your authenticator app"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/[^\d\s]/g, "").slice(0, 7))}
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="123 456"
              autoFocus
              required
            />
          ) : (
            <Field
              key="password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              autoFocus
              required
              side={
                <TextLink href="/reset" small>
                  Forgot it?
                </TextLink>
              }
            />
          )}
          <FormError>{error}</FormError>
          <Button type="submit" busy={busy === "form"} data-sound="button">
            Sign in
          </Button>
          <TextButton
            onClick={() => {
              setWithCode((c) => !c)
              setError(null)
            }}
          >
            {withCode ? "Use your password instead" : "Use an authenticator code instead"}
          </TextButton>
        </form>
      )}
    </AuthFrame>
  )
}
