import PageHero from '@/components/ui/PageHero'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <PageHero title="Lost at sea" kicker="Page not found">
      <p>This page doesn’t exist or has moved. Head back to the surface, or browse the catalogue.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/">Back to the homepage</Button>
        <Button to="/products" variant="quiet">
          Browse products
        </Button>
      </div>
    </PageHero>
  )
}
