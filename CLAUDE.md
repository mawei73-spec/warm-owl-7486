# AI Playground Template

This is a Next.js 15 promotional landing page project with pre-built block components.

## Available Blocks

Import blocks from `@/blocks`:

```tsx
import { Hero, BannerSection, CardSection, FaqSection, Heading, Text, ImageBlock, Button } from '@/blocks'
```

### Block Components

| Component | Description | Key Props |
|-----------|-------------|-----------|
| `Hero` | Full-width hero section with CTA | `heading`, `subheading`, `ctaText`, `ctaUrl`, `backgroundImage`, `backgroundColor` |
| `BannerSection` | Image + text banner with button | `heading`, `description`, `imageSrc`, `buttonText`, `buttonUrl` |
| `CardSection` | Grid of feature cards | `heading`, `cards: { title, description, imageSrc, iconSrc }[]` |
| `FaqSection` | Accordion FAQ list | `heading`, `questions: { question, answer }[]` |
| `Heading` | Configurable heading (h1-h6) | `text`, `level`, `color`, `align` |
| `Text` | Paragraph text | `text`, `color`, `size`, `align` |
| `ImageBlock` | Responsive image | `src`, `alt`, `rounded` |
| `Button` | CTA button (primary/secondary/outline) | `text`, `url`, `variant`, `size`, `fullWidth` |

## Styling

- **Tailwind CSS** with a dark theme by default
- Color tokens: `brand`, `text-primary`, `text-secondary`, `text-tertiary`, `layer-1` (darkest), `layer-2`, `layer-3` (lightest)
- Utility: `cx()` from `@/component/cx` for class name composition
- Animations: `animate-fade-in`, `animate-slide-up`, `animate-slide-down`

## How to Build Pages

Modify `src/app/page.tsx` to compose blocks into a landing page. Example:

```tsx
import { Hero, CardSection, FaqSection } from '@/blocks'

export default function Home() {
  return (
    <main>
      <Hero
        heading="Big Promotion"
        subheading="Don't miss out on amazing rewards"
        ctaText="Join Now"
      />
      <CardSection
        heading="Why Join?"
        cards={[
          { title: 'Bonus', description: 'Get up to 100% deposit bonus' },
          { title: 'Free Spins', description: '50 free spins on sign up' },
          { title: 'VIP', description: 'Exclusive VIP rewards' },
        ]}
      />
      <FaqSection />
    </main>
  )
}
```

## Rules

- Always modify `src/app/page.tsx` as the main entry point
- Use existing block components — compose them, customize their props
- You can create new components in `src/blocks/` if needed
- Keep the dark theme aesthetic (use layer-* and text-* color tokens)
- All blocks are client components ('use client')
