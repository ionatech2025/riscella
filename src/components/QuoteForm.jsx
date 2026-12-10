import { useEffect, useRef, useState } from 'react'
import { submitRfq } from '../rfq/submitRfq'

const categories = [
  'Chemical Reagents & Media',
  'Laboratory Consumables (Plasticware/Glassware)',
  'Safety Gear / PPE & Cold-Chain Sensitive Products',
  'Heavy Lab Equipment & Hardware',
]

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [fileName, setFileName] = useState('')
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [submissionTitle, setSubmissionTitle] = useState('Thank you')
  const [submissionKicker, setSubmissionKicker] = useState('Request received')
  const successRef = useRef(null)
  const formRef = useRef(null)
  const skipFormScroll = useRef(true)

  function onAttachmentChange(event) {
    const file = event.currentTarget.files?.[0]
    const allowedExtensions = /\.(pdf|xlsx|csv|docx)$/i
    if (file && file.size > 5 * 1024 * 1024) {
      event.currentTarget.value = ''
      setFileName('')
      setSubmitError('Please choose an attachment smaller than 5MB.')
    } else if (file && !allowedExtensions.test(file.name)) {
      event.currentTarget.value = ''
      setFileName('')
      setSubmitError('Please choose a PDF, XLSX, CSV, or DOCX attachment.')
    } else {
      setFileName(file ? file.name : '')
      setSubmitError('')
    }
  }

  async function onSubmit(event) {
    event.preventDefault()
    setSubmitError('')

    try {
      const result = await submitRfq(event.currentTarget)
      setSubmissionKicker(result.kicker)
      setSubmissionTitle(result.title)
      setSubmissionMessage(result.message)
      setSubmitted(true)
    } catch (error) {
      console.error('Unable to submit RFQ form.', error)
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'We could not submit your RFQ. Please email the technical desk or try again.',
      )
    }
  }

  useEffect(() => {
    if (submitted) {
      skipFormScroll.current = false
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      successRef.current?.focus()
      return
    }
    if (skipFormScroll.current) return
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [submitted])

  function sendAnother() {
    setFileName('')
    setSubmitError('')
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className="form-success" ref={successRef} tabIndex={-1} role="status">
        <div className="form-success-mark" aria-hidden="true">
          <svg viewBox="0 0 52 52">
            <circle className="form-success-ring" cx="26" cy="26" r="23" />
            <path className="form-success-check" d="M15 27.5 22.5 35 37.5 18" />
          </svg>
        </div>
        <p className="form-success-kicker">{submissionKicker}</p>
        <h3>{submissionTitle}</h3>
        <p className="form-success-copy">{submissionMessage}</p>
        <button className="btn btn-teal" type="button" onClick={sendAnother}>
          Send another RFQ
        </button>
      </div>
    )
  }

  return (
    <>
    <div className="rfq-form-anchor" ref={formRef} />
    <p className="section-kicker">Request a Quote</p>
    <h2>Send your requirements</h2>
    <p className="request-help-text">
      Share your product needs and we’ll prepare the best sourcing option for you.
    </p>
    <form
      className="form rfq-form"
      name="b2b-rfq"
      method="POST"
      data-netlify="true"
      encType="multipart/form-data"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="b2b-rfq" />

      <fieldset className="form-panel">
        <legend>Corporate &amp; vetting credentials</legend>
        <div className="form-two-column">
          <div className="field-group">
            <label htmlFor="rfq-name">Full name</label>
            <input id="rfq-name" name="name" type="text" placeholder="e.g. Sarah Jenkins" required />
          </div>
          <div className="field-group">
            <label htmlFor="rfq-email">Corporate email address</label>
            <input id="rfq-email" name="email" type="email" placeholder="name@institution.org" required />
            {/* <small>Please use your institutional or company domain.</small> */}
          </div>
          <div className="field-group">
            <label htmlFor="rfq-company">Company / institution name</label>
            <input id="rfq-company" name="company" type="text" placeholder="e.g. Apex Diagnostic Laboratories Ltd" required />
          </div>
          <div className="field-group">
            <label htmlFor="rfq-sector">Industry / sector</label>
            <select id="rfq-sector" name="sector" required defaultValue="">
              <option value="" disabled>Select your sector</option>
              <option>Clinical &amp; Pathology Diagnostics</option>
              <option>Industrial Chemical / Advanced Manufacturing</option>
              <option>Pharmaceutical / Biotech Production</option>
              <option>Higher Education &amp; Academic Research</option>
              <option>Other / Government Agency</option>
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset className="form-panel">
        <legend>Manifest &amp; requirements</legend>
        <div className="field-group">
          <span className="field-label">Inventory categories needed</span>
          <div className="checkbox-grid">
            {categories.map((category) => (
              <label className="checkbox-label" key={category}>
                <input type="checkbox" name="categories" value={category} />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="field-group">
          <label htmlFor="rfq-requirements">Itemized requirements &amp; SKUs</label>
          <textarea
            id="rfq-requirements"
            name="requirements"
            rows="5"
            placeholder="List part numbers, manufacturers, grades (e.g. Analytical, USP), and required quantities."
            required
          />
        </div>
        <div className="field-group">
  {/* <div className="upload-zone">
    <input
      id="rfq-attachment"
      name="attachment"
      type="file"
      accept=".pdf,.xlsx,.csv,.docx"
      aria-label="Attach your procurement spreadsheet, RFQ document or bill of materials"
      onChange={onAttachmentChange}
    />
    <span className="upload-icon" aria-hidden="true">+</span>
    <span className="upload-copy">
      <strong>{fileName || 'Drag & drop your procurement spreadsheet, RFQ or BOM here'}</strong>
      <small>
        {fileName ? 'Click or drop to replace' : 'or click to browse · .pdf, .xlsx, .csv, .docx · max 5MB'}
      </small>
    </span>
  </div> */}
</div>
      </fieldset>

      <fieldset className="form-panel">
        <legend>Logistics &amp; procurement framework</legend>
        <div className="form-two-column">
          <div className="field-group">
            <span className="field-label">Requested delivery timeline</span>
            <label className="radio-label"><input type="radio" name="timeline" value="Urgent / Critical" required /> Urgent / Critical</label>
            <label className="radio-label"><input type="radio" name="timeline" value="Standard Net 30 Days" /> Standard Net 30 days</label>
            <label className="radio-label"><input type="radio" name="timeline" value="Routine Stock" /> Routine stock / standing order</label>
          </div>
          <div className="field-group">
            <span className="field-label">Temperature / specialized handling</span>
            <label className="radio-label"><input type="radio" name="handling" value="Cold-chain required" required /> Yes, cold-chain mandatory</label>
            <label className="radio-label"><input type="radio" name="handling" value="Ambient storage" /> No, ambient storage is acceptable</label>
          </div>
          <div className="field-group">
            <label htmlFor="rfq-payment">Preferred payment / billing terms</label>
            <select id="rfq-payment" name="payment" required defaultValue="">
              <option value="" disabled>Select payment terms</option>
              <option>Corporate Purchase Order (PO) Processing</option>
              <option>Net 30 Days Invoicing</option>
              <option>Net 60 Days Invoicing</option>
              <option>Advance T/T / Cash Before Delivery</option>
            </select>
          </div>
        </div>
      </fieldset>

      <button className="btn btn-teal" type="submit">Submit Official RFQ</button>
      {submitError ? <p className="form-status form-error" role="alert">{submitError}</p> : null}
    </form>
    </>
  )
}
