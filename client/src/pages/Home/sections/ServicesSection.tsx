import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServicesShowcase } from '@/components/Services/ServicesShowcase';

export default function ServicesSection() {
  return (
    <Section tone='soft' aria-labelledby='services-heading'>
      <SectionHeading
        id='services-heading'
        title='השירותים שלי'
        subtitle='מענה מקיף לכל שלב בדרך לבית שלכם'
        className='mb-10 md:mb-14'
      />
      <ServicesShowcase />
    </Section>
  );
}
