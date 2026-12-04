import { CheckCircle2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { submitForm } from '../lib/submitForm'
import { validateDemoField, validateDemoForm } from '../lib/validators'
import Button from './Button'
import FormField from './FormField'
import Modal from './Modal'

const TEAM_SIZE_OPTIONS = [
  { value: '', label: 'Select team size' },
  { value: '1-5', label: '1–5 people' },
  { value: '6-15', label: '6–15 people' },
  { value: '16-50', label: '16–50 people' },
  { value: '50+', label: '50+ people' },
]

export default function DemoModal({ isOpen, onClose }) {
  const [values, setValues] = useState({
    name: '',
    email: '',
    company: '',
    teamSize: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const companyRef = useRef(null)
  const teamSizeRef = useRef(null)

  const handleChange = (field) => (e) => {
    const nextVal = e.target.value
    setValues((prev) => ({ ...prev, [field]: nextVal }))
    if (errors[field]) {
      const msg = validateDemoField(field, nextVal)
      setErrors((prev) => ({ ...prev, [field]: msg }))
    }
  }

  const handleBlur = (field) => () => {
    const msg = validateDemoField(field, values[field])
    setErrors((prev) => ({ ...prev, [field]: msg }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return

    const nextErrors = validateDemoForm(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      if (nextErrors.name) nameRef.current?.focus()
      else if (nextErrors.email) emailRef.current?.focus()
      else if (nextErrors.company) companyRef.current?.focus()
      else if (nextErrors.teamSize) teamSizeRef.current?.focus()
      return
    }

    setSubmitting(true)
    await submitForm()
    setSubmitting(false)
    setSubmitted(true)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Book a demo"
      subtitle={submitted ? undefined : 'See how FlowDesk fits your team workflow.'}
      maxWidth="max-w-lg"
    >
      {submitted ? (
        <div className="space-y-[20px]">
          <div className="flex items-start gap-[12px] rounded-[16px] border border-static-black bg-toxic-lime p-[16px]">
            <CheckCircle2 className="mt-[2px] h-[20px] w-[20px] shrink-0 text-static-black" strokeWidth={2} aria-hidden="true" />
            <p className="text-sm font-bold leading-relaxed text-static-black">
              Thanks, we&apos;ve got your request. (Demo only — nothing was sent or stored.)
            </p>
          </div>
          <Button variant="secondary" size="md" className="w-full" onClick={onClose}>
            Close
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-[16px]">
          <FormField
            inputRef={nameRef}
            label="Full name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Aarav Mehta"
            required
            value={values.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            error={errors.name}
          />

          <FormField
            inputRef={emailRef}
            label="Work email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="aarav@company.com"
            required
            value={values.email}
            onChange={handleChange('email')}
            onBlur={handleBlur('email')}
            error={errors.email}
          />

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            <FormField
              inputRef={companyRef}
              label="Company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Kiran Studio"
              required
              value={values.company}
              onChange={handleChange('company')}
              onBlur={handleBlur('company')}
              error={errors.company}
            />

            <FormField
              inputRef={teamSizeRef}
              label="Team size"
              name="teamSize"
              type="select"
              required
              value={values.teamSize}
              onChange={handleChange('teamSize')}
              onBlur={handleBlur('teamSize')}
              options={TEAM_SIZE_OPTIONS}
              error={errors.teamSize}
            />
          </div>

          <FormField
            label="Message (optional)"
            name="message"
            type="textarea"
            rows={3}
            placeholder="Tell us what your team is currently using…"
            value={values.message}
            onChange={handleChange('message')}
          />

          <div className="pt-[6px]">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={submitting}
              className="w-full"
            >
              Request demo
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}
