import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'

export default function AccessibilityPage() {
  usePageMeta('Accessibility — Whiskey', 'Accessibility approach for the Whiskey hotel concept website.')
  return (
    <section className="text-page section-shell">
      <Reveal><span className="eyebrow">Access for everyone</span><h1>Accessibility</h1><p className="text-page__intro">Whiskey is a fictional concept, but its interface is designed to demonstrate an intentional and inclusive guest experience.</p></Reveal>
      <Reveal className="text-page__section"><h2>What this concept supports</h2><p>Semantic headings and landmarks, keyboard-accessible navigation, visible focus states, descriptive alternative text, reduced-motion preferences, readable contrast and large touch targets.</p></Reveal>
      <Reveal className="text-page__section"><h2>Before publication</h2><p>Complete an accessibility audit with real content, production integrations and target browsers. Add accurate property accessibility information, including step-free routes, room details and assistance contacts.</p></Reveal>
      <Reveal className="text-page__section"><h2>Feedback</h2><p>Replace this section with a real accessibility contact route: [ACCESSIBILITY EMAIL] / [PHONE].</p></Reveal>
    </section>
  )
}
