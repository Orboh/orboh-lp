import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/Hero';
import { WasteLabSection, WasteWaitlistSection, WasteWhySection } from '@/components/IndustrialWaste';
import { WhatWeCanDoSection } from '@/components/CaseStudy';
import { RaaSSection } from '@/components/RaaS';
import { DemoVideoSection } from '@/components/DemoVideo';
import { NewsSection } from '@/components/News';
import { TeamSection } from '@/components/Team';
import { CTASection } from '@/components/CTA';
import { Footer } from '@/components/Footer/Footer';
import { useSeo } from '@/seo/useSeo';

// Autoplay muted and without the Loom top bar, so the frame is all video.
const LOOM_VIDEO_URL =
  'https://www.loom.com/embed/d99c9192aa50466f881a330a0813f732?autoplay=1&muted=true&hideEmbedTopBar=true&hide_owner=true&hide_share=true&hide_title=true';

/**
 * Built around industrial waste sorting (2026-12-12): the waste page's
 * sections come straight after the hero; construction and agriculture follow
 * as other sites the same robots work on. How We Work, the field trial promo,
 * the hackathon promo and the dev log are off the home page.
 */
export function HomePage() {
  // No scroll reset here: the footer's "/#team" anchor has to keep working.
  useSeo('');

  return (
    <Layout>
      <HeroSection />
      <WasteWhySection />
      <WasteLabSection />
      <WasteWaitlistSection />
      <WhatWeCanDoSection />
      <DemoVideoSection videoUrl={LOOM_VIDEO_URL} />
      <RaaSSection />
      <NewsSection compact />
      <TeamSection />
      <CTASection />
      <Footer />
    </Layout>
  );
}
