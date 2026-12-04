import { CheckCircle2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { submitForm } from '../lib/submitForm'
import { validateSignupField, validateSignupForm } from '../lib/validators'
import Button from './Button'
import FormField from './FormField'
import Modal from './Modal'

const PLAN_OPTIONS = [
  { value: 'Free', label: 'Free — ₹0/mo' },
  { value: 'Starter', label: 'Starter — ₹299/mo' },
  { value: 'Business', label: 'Business — ₹699/mo' },
]

export default function SignupModal({ isOpen, onClose, initialPlan = 'Free' }) {
  const [values, setValues] = useState({ email: '', plan: initialPlan })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const emailRef = useRef(null)
  const planRef = useRef(null)

  const handleChange = (field) => (e) => {
    const nextVal = e.target.value
    setValues((prev) => ({ ...prev, [field]: nextVal }))
    if (errors[field]) {
      const msg = validateSignupField(field, nextVal)
      setErrors((prev) => ({ ...prev, [field]: msg }))
    }
  }

  const handleBlur = (field) => () => {
    const msg = validateSignupField(field, values[field])
    setErrors((prev) => ({ ...prev, [field]: msg }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return

    const nextErrors = validateSignupForm(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      if (nextErrors.email) {
        emailRef.current?.focus()
      } else if (nextErrors.plan) {
        planRef.current?.focus()
      }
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
      title="Start free"
      subtitle={submitted ? undefined : 'Set up your FlowDesk demo workspace in seconds.'}
    >
      {submitted ? (
        <div className="space-y-[20px]">
          <div className="flex items-start gap-[12px] rounded-[16px] border border-static-black bg-toxic-lime p-[16px]">
            <CheckCircle2 className="mt-[2px] h-[20px] w-[20px] shrink-0 text-static-black" strokeWidth={2} aria-hidden="true" />
            <p className="text-sm font-bold leading-relaxed text-static-black">
              You&apos;re on the early-access list. (Demo only — nothing was sent or stored.)
            </p>
          </div>
          <Button variant="secondary" size="md" className="w-full" onClick={onClose}>
            Close
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-[16px]">
          <FormField
            inputRef={emailRef}
            label="Work email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            value={values.email}
            onChange={handleChange('email')}
            onBlur={handleBlur('email')}
            error={errors.email}
          />

          <FormField
            inputRef={planRef}
            label="Selected plan"
            name="plan"
            type="select"
            required
            value={values.plan}
            onChange={handleChange('plan')}
            onBlur={handleBlur('plan')}
            options={PLAN_OPTIONS}
            error={errors.plan}
          />

          <div className="pt-[6px]">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={submitting}
              className="w-full"
            >
              Create my workspace
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}
