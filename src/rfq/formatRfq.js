function display(value) {
  if (Array.isArray(value)) {
    const items = value.map((item) => String(item).trim()).filter(Boolean)
    return items.length ? items.join(', ') : 'Not specified'
  }
  if (value === undefined || value === null || String(value).trim() === '') {
    return 'Not specified'
  }
  return String(value)
}

export function rfqText(fields, attachmentName = '') {
  const lines = [
    `Full name: ${display(fields.name)}`,
    `Company / institution: ${display(fields.company)}`,
    `Corporate email: ${display(fields.email)}`,
    `Industry / sector: ${display(fields.sector)}`,
    `Inventory categories: ${display(fields.categories)}`,
    `Requested timeline: ${display(fields.timeline)}`,
    `Specialized handling: ${display(fields.handling)}`,
    `Payment terms: ${display(fields.payment)}`,
    '',
    'Itemized requirements:',
    display(fields.requirements),
  ]

  if (attachmentName) {
    lines.push('', `Attachment: ${attachmentName}`)
  }

  return lines.join('\n')
}

export function readForm(form) {
  const source = new FormData(form)
  const body = new FormData()
  const fields = {}
  let attachment = null

  for (const [key, value] of source.entries()) {
    if (value instanceof File) {
      if (value.size > 0) {
        attachment = value
        body.append(key, value, value.name)
      }
      continue
    }

    body.append(key, value)
    if (key === 'form-name') continue

    if (fields[key] === undefined) {
      fields[key] = value
    } else if (Array.isArray(fields[key])) {
      fields[key].push(value)
    } else {
      fields[key] = [fields[key], value]
    }
  }

  return { body, fields, attachment }
}
