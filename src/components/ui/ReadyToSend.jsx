import { Icon } from '@iconify/react'
import Button from '@/components/ui/Button'
import { mailto, whatsappLink } from '@/data/company'
import { useI18n } from '@/i18n'

// The prepared message with the ways to send it. Shared with the supplier form.
export default function ReadyToSend({ draft, subject, copied, onCopy, innerRef, ns }) {
  const { t } = useI18n()
  return (
    <div ref={innerRef} tabIndex={-1} className="scroll-mt-28 rounded-[4px] bg-navy p-5 text-white outline-none md:p-10">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)]">{t(`${ns}.readyTitle`)}</h2>
          <p className="mt-3 text-white/80">{t(`${ns}.readyLead`)}</p>
          <div className="mt-6 flex flex-col gap-3">
            <Button href={mailto(subject, draft)} variant="gold">
              <Icon icon="ph:envelope-simple-bold" width="18" aria-hidden="true" />
              {t('form.email')}
            </Button>
            <Button href={whatsappLink(draft)} variant="ghost" target="_blank" rel="noreferrer">
              <Icon icon="ph:whatsapp-logo-bold" width="18" aria-hidden="true" />
              {t('form.whatsapp')}
            </Button>
            <Button variant="ghost" onClick={onCopy}>
              <Icon icon={copied ? 'ph:check-bold' : 'ph:copy-bold'} width="18" aria-hidden="true" />
              {copied ? t('form.copied') : t('form.copy')}
            </Button>
          </div>
          <p className="mt-3 min-h-6 text-[0.9rem] text-white/70" aria-live="polite">
            {copied ? t('form.copiedNote') : ''}
          </p>
        </div>
        <textarea
          readOnly
          dir="ltr"
          value={draft}
          rows={Math.min(22, draft.split('\n').length + 1)}
          aria-label={t(`${ns}.readyTitle`)}
          data-lenis-prevent
          className="w-full resize-y rounded-[3px] bg-white p-4 text-[0.92rem] leading-relaxed text-ink outline-none focus:ring-4 focus:ring-gold md:p-5 lg:col-span-8"
        />
      </div>
    </div>
  )
}
