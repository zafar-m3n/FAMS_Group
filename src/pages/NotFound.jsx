import PageHero from '@/components/ui/PageHero'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <PageHero title="Lost at sea" kicker="Page not found">
      <p className="text-slate">This page doesn’t exist or has moved. Head back to the homepage, or browse the catalogue.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button to="/">Back to the homepage</Button>
        <Button to="/products" variant="outline">
          Browse products
        </Button>
      </div>
    </PageHero>
  )
}
