import { headers } from 'next/headers'
import { CONTACT_EMAIL } from '@/lib/company'

// Entra app "Everbright website contact form". It can only send as CONTACT_EMAIL
// and trusts the identity token Vercel issues to production, so there is no secret.
const TENANT_ID = '893b43d4-5d13-44f7-bbfa-d1645d633717'
const CLIENT_ID = '159a2a85-f2c2-432d-ba4e-b27864e1a50f'

async function post(url: string, init: RequestInit) {
  const response = await fetch(url, {
    ...init,
    method: 'POST',
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) {
    throw new Error(`${new URL(url).host} ${response.status}: ${await response.text()}`)
  }
  return response
}

async function accessToken() {
  const identity =
    (await headers()).get('x-vercel-oidc-token') ?? process.env.VERCEL_OIDC_TOKEN ?? ''
  const response = await post(`https://login.microsoftonline.com/${TENANT_ID}/oauth2/v2.0/token`, {
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_assertion: identity,
      client_assertion_type: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
      grant_type: 'client_credentials',
      scope: 'https://graph.microsoft.com/.default',
    }),
  })
  return ((await response.json()) as { access_token: string }).access_token
}

export async function sendToContactMailbox(mail: {
  subject: string
  html: string
  replyTo: { name: string; address: string }
}) {
  await post(`https://graph.microsoft.com/v1.0/users/${CONTACT_EMAIL}/sendMail`, {
    headers: {
      Authorization: `Bearer ${await accessToken()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: {
        subject: mail.subject,
        body: { contentType: 'HTML', content: mail.html },
        toRecipients: [{ emailAddress: { address: CONTACT_EMAIL } }],
        replyTo: [{ emailAddress: mail.replyTo }],
      },
      saveToSentItems: false,
    }),
  })
}
