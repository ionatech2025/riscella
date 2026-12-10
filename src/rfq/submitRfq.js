import { CONTACT } from '../data'
import { readForm, rfqText } from './formatRfq'

const RECEIVED = {
  kicker: 'Request received',
  title: 'Thank you',
  message:
    'Your requirements are with our technical desk. A specialist will review every item you listed, together with any file you attached, and send a formal quotation with availability and lead time within 24 business hours.',
}

const SUBJECT = 'B2B RFQ - Riscella Enterprises'

function providerName() {
  const configured = import.meta.env.VITE_RFQ_PROVIDER?.trim().toLowerCase()
  if (configured) return configured

  const endpoint = import.meta.env.VITE_RFQ_ENDPOINT?.trim()
  if (!endpoint) return 'mailto'
  if (endpoint === '/') return 'netlify'
  if (endpoint.includes('formspree.io')) return 'formspree'
  if (endpoint.includes('web3forms.com')) return 'web3forms'
  return 'endpoint'
}

function endpoint() {
  const value = import.meta.env.VITE_RFQ_ENDPOINT?.trim()
  if (!value) {
    throw new Error('Set VITE_RFQ_ENDPOINT to this provider’s form URL.')
  }
  return value
}

async function readJson(response) {
  return response.json().catch(() => ({}))
}

async function submitWeb3Forms(form) {
  const accessKey = import.meta.env.VITE_RFQ_ACCESS_KEY?.trim()
  if (!accessKey) {
    throw new Error('Set VITE_RFQ_ACCESS_KEY to your Web3Forms access key.')
  }

  const { body, fields, attachment } = readForm(form)
  body.set('access_key', accessKey)
  body.set('subject', SUBJECT)
  if (fields.name) body.set('from_name', fields.name)

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body,
  })
  const data = await readJson(response)
  if (!response.ok || data.success === false) {
    const message = data.message || data.body?.message
    if (attachment && (!message || /pro|upgrade|subscription|attachment|file/i.test(message))) {
      throw new Error(
        message
          ? `${message} Web3Forms only delivers files on a Pro plan, and each file must be 5 MB or smaller. You can submit again without the file.`
          : 'Web3Forms did not accept the file. File attachments require a Pro plan, and each file must be 5 MB or smaller. Submit again without the file, or upgrade the plan.',
      )
    }
    throw new Error(message || 'Web3Forms could not send this RFQ.')
  }
  return RECEIVED
}

async function submitFormspree(form) {
  const { body, fields } = readForm(form)
  if (fields.email) body.set('_replyto', fields.email)
  body.set('_subject', SUBJECT)

  const response = await fetch(endpoint(), {
    method: 'POST',
    body,
    headers: { Accept: 'application/json' },
  })
  const data = await readJson(response)
  if (!response.ok) {
    const detail = Array.isArray(data.errors)
      ? data.errors.map((error) => error.message).filter(Boolean).join(' ')
      : data.error
    throw new Error(detail || 'Formspree could not send this RFQ.')
  }
  return RECEIVED
}

async function submitEndpoint(form) {
  const response = await fetch(endpoint(), {
    method: 'POST',
    body: readForm(form).body,
  })
  if (!response.ok) {
    throw new Error(`RFQ submission failed with status ${response.status}`)
  }
  return RECEIVED
}

async function submitNetlify(form) {
  const response = await fetch('/', {
    method: 'POST',
    body: readForm(form).body,
  })
  if (!response.ok) {
    throw new Error(`RFQ submission failed with status ${response.status}`)
  }
  return RECEIVED
}

function submitMailto(form) {
  const { fields, attachment } = readForm(form)
  const attachmentNote = attachment
    ? `${attachment.name} (attach this file in your email app before sending)`
    : ''
  const href =
    `mailto:${CONTACT.email}` +
    `?subject=${encodeURIComponent(SUBJECT)}` +
    `&body=${encodeURIComponent(rfqText(fields, attachmentNote))}`

  window.location.href = href
  return {
    kicker: 'One step left',
    title: 'Thank you',
    message:
      'Your email app is opening with this request ready to send. Attach your file there if you selected one, then send it. Our technical desk will reply with a formal quotation within 24 business hours.',
  }
}

const providers = {
  web3forms: submitWeb3Forms,
  formspree: submitFormspree,
  endpoint: submitEndpoint,
  netlify: submitNetlify,
  mailto: submitMailto,
}

export async function submitRfq(form) {
  const name = providerName()
  const submit = providers[name]
  if (!submit) {
    throw new Error(`Unknown RFQ provider "${name}". Use web3forms, formspree, endpoint, netlify, or mailto.`)
  }
  return submit(form)
}
