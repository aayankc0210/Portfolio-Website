import { AxisDivider } from '@/components/AxisDivider';
import { Hero } from '@/components/Hero';
import { ProjectsSection } from '@/components/ProjectsSection';

export function HomePage() {
  return (
    <>
      <Hero />
      <AxisDivider />
      <ProjectsSection />
    </>
  );
}
