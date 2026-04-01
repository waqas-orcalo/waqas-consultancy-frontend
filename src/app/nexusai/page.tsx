'use client';
import { useRouter } from 'next/navigation';
import HeroSection from '@/modules/nexusai/homepage/HeroSection';
import CategoryChips from '@/modules/nexusai/homepage/CategoryChips';
import StatsBar from '@/modules/nexusai/homepage/StatsBar';
import FeaturedModels from '@/modules/nexusai/homepage/FeaturedModels';
import BuiltForBuilders from '@/modules/nexusai/homepage/BuiltForBuilders';
import AILabsSection from '@/modules/nexusai/homepage/AILabsSection';
import ComparisonTable from '@/modules/nexusai/homepage/ComparisonTable';
import TrendingSection from '@/modules/nexusai/homepage/TrendingSection';
import BudgetSection from '@/modules/nexusai/homepage/BudgetSection';
import UseCaseSection from '@/modules/nexusai/homepage/UseCaseSection';
import NewsletterCTA from '@/modules/nexusai/homepage/NewsletterCTA';
import NexusFooter from '@/modules/nexusai/homepage/NexusFooter';

export default function NexusAIHomePage() {
  const router = useRouter();

  const goToMarketplace = () => router.push('/nexusai/marketplace');

  return (
    <>
      {/* 1. Hero — big heading, search bar */}
      <HeroSection
        onSearch={(q) =>
          router.push(`/nexusai/marketplace?q=${encodeURIComponent(q)}`)
        }
      />

      {/* 2. Category quick-start chips */}
      <CategoryChips
        onSelect={(id) => router.push(`/nexusai/marketplace?category=${id}`)}
      />

      {/* 3. Stats bar */}
      <StatsBar />

      {/* 4. Featured models grid */}
      <FeaturedModels onBrowseAll={goToMarketplace} />

      {/* 5. Built for every builder features */}
      <BuiltForBuilders />

      {/* 6. Browse by AI Lab */}
      <AILabsSection
        onLabClick={(id) =>
          id !== 'all' && router.push(`/nexusai/marketplace?lab=${id}`)
        }
      />

      {/* 7. Flagship model comparison table (sortable) */}
      <ComparisonTable />

      {/* 8. Trending this week */}
      <TrendingSection />

      {/* 9. Find by budget */}
      <BudgetSection />

      {/* 10. Quick-start by use case */}
      <UseCaseSection />

      {/* 11. Newsletter CTA (dark bg, email form with validation) */}
      <NewsletterCTA />

      {/* 12. Footer */}
      <NexusFooter />
    </>
  );
}
