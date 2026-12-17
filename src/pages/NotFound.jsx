import PageHero from '@/components/ui/PageHero'
import Button from '@/components/ui/Button'
import { useT } from '@/i18n'

export default function NotFound() {
  const t = useT()
  return (
    <PageHero title={t('notFound.title')} kicker={t('notFound.kicker')}>
      <p>{t('notFound.lead')}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button to="/" variant="light">
          {t('notFound.home')}
        </Button>
        <Button to="/products" variant="ghost">
          {t('nav.products')}
        </Button>
      </div>
    </PageHero>
  )
}
