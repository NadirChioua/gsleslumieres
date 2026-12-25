import { TESTIMONIALS } from '@/lib/constants';
import SectionTitle from '@/components/shared/SectionTitle';
import TestimonialCard from '@/components/shared/TestimonialCard';

// Each testimonial is rendered once: a swipeable row on mobile, a 3-column grid on desktop.
// (The page used to render the list twice, once per breakpoint, which duplicated the text in the HTML.)
export default function TestimonialsCarousel() {
  return (
    <section className="section-padding">
      <div className="container-page">
        <SectionTitle
          eyebrow="Témoignages"
          title="Ce que disent les parents"
          subtitle="La confiance des familles est notre plus belle récompense."
        />

        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {TESTIMONIALS.map((t) => (
            <div key={t.name + t.quote} className="w-[85%] shrink-0 snap-center md:w-auto">
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
