import Button from './Button'
import Modal from './Modal'

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'FlowDesk is a fictional SaaS product created solely as a portfolio demonstration. This site does not operate user accounts, analytics trackers, or external data pipelines.',
      'Any details typed into the demo signup or demo request forms are validated only in your browser to demonstrate form interaction. Nothing is transmitted to a server, stored in a database, or logged.',
      'Because no personal information is collected or retained, no data-deletion requests or cookie consent banners are required.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    paragraphs: [
      'FlowDesk is a static portfolio showcase and does not provide an active software service, subscription billing, or customer support.',
      'All pricing tiers, customer names, company wordmarks, and workspace metrics shown on this page are illustrative sample data and do not represent a commercial offering.',
      'By browsing this demonstration, you acknowledge that all interactive controls (modals, forms, and tabs) exist purely to preview front-end interface craft.',
    ],
  },
}

export default function LegalModal({ isOpen, onClose, type = 'privacy' }) {
  const content = LEGAL_COPY[type] ?? LEGAL_COPY.privacy

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={content.title} maxWidth="max-w-lg">
      <div className="space-y-[16px] text-sm leading-relaxed text-static-black">
        <p className="rounded-[12px] border border-static-black bg-sticker-khaki px-[14px] py-[10px] font-bold">
          Demonstration content — not an actual legal policy.
        </p>

        {content.paragraphs.map((text) => (
          <p key={text} className="text-hairline-smoke">
            {text}
          </p>
        ))}

        <div className="pt-[8px]">
          <Button variant="secondary" size="md" className="w-full" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  )
}
