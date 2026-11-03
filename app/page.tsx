import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { Testimonial } from "@/components/sections/testimonial";
import home from "@/content/pages/home.json";
import site from "@/content/site.json";

export const metadata: Metadata = {
  description: home.seo.description,
  title: { absolute: `${site.name} | ${home.seo.title}` },
};

export default function HomePage() {
  return (
    <>
      <Hero content={home.hero} />
      <Features content={home.features} />
      <Testimonial content={home.testimonial} />
      <CtaBand {...home.cta} />
    </>
  );
}
