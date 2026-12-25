import { HeroSection } from "@/components/organisms/HeroSectionHome";
import { ProblemSection } from "@/components/organisms/ProblemSection";
import { SolutionsSection } from "@/components/organisms/SolutionSection";
import { StepsSection } from "@/components/organisms/StepSection";
import { ArticlesSection } from "@/components/organisms/ArticleSlide";
import { FaqSection } from "@/components/organisms/FaqSection";
import { PricingSection } from "@/components/organisms/PricingSection";
import { TestimonialsSection } from "@/components/organisms/TestimonialSection";
import { TrustedBySection } from "@/components/organisms/TrustedBySection";
import { BlogIndexTemplate } from "@/components/templates/blog-index";
import { parseBlogQuery, type RawSearchParams } from "@/lib/blog/routes";
import { SERVICES_ENABLED } from "@/lib/site-config";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  if (!SERVICES_ENABLED) {
    return <BlogIndexTemplate query={parseBlogQuery(await searchParams)} />;
  }

  return (
    <>
      <HeroSection />
      <TrustedBySection />
      <ProblemSection />
      <SolutionsSection />
      <StepsSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <ArticlesSection />
    </>
  );
}
