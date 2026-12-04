const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(value) {
  const trimmed = String(value ?? '').trim()
  if (!trimmed) return 'Please enter your email address.'
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address (e.g. you@company.com).'
  return ''
}

export function validateName(value) {
  const trimmed = String(value ?? '').trim()
  if (!trimmed) return 'Please enter your name.'
  if (trimmed.length < 2) return 'Name must be at least 2 characters.'
  return ''
}

export function validateRequired(value, label) {
  const trimmed = String(value ?? '').trim()
  if (!trimmed) return `Please enter ${label}.`
  return ''
}

export function validateSignupField(name, value) {
  if (name === 'email') return validateEmail(value)
  if (name === 'plan') return validateRequired(value, 'a plan')
  return ''
}

export function validateSignupForm(values) {
  const errors = {}
  const emailErr = validateSignupField('email', values.email)
  if (emailErr) errors.email = emailErr
  const planErr = validateSignupField('plan', values.plan)
  if (planErr) errors.plan = planErr
  return errors
}

export function validateDemoField(name, value) {
  if (name === 'name') return validateName(value)
  if (name === 'email') return validateEmail(value)
  if (name === 'company') return validateRequired(value, 'your company name')
  if (name === 'teamSize') return validateRequired(value, 'your team size')
  return ''
}

export function validateDemoForm(values) {
  const errors = {}
  const nameErr = validateDemoField('name', values.name)
  if (nameErr) errors.name = nameErr
  const emailErr = validateDemoField('email', values.email)
  if (emailErr) errors.email = emailErr
  const companyErr = validateDemoField('company', values.company)
  if (companyErr) errors.company = companyErr
  const teamErr = validateDemoField('teamSize', values.teamSize)
  if (teamErr) errors.teamSize = teamErr
  return errors
}
