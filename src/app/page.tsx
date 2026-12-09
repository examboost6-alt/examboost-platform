import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';

const Banners = dynamic(() => import('@/components/Banners'));
const Categories = dynamic(() => import('@/components/Categories'));
const Features = dynamic(() => import('@/components/Features'));
const DashboardPreview = dynamic(() => import('@/components/DashboardPreview'));
const FreeTests = dynamic(() => import('@/components/FreeTests'));
const Pricing = dynamic(() => import('@/components/Pricing'));
const Testimonials = dynamic(() => import('@/components/Testimonials'));
const AppPromo = dynamic(() => import('@/components/AppPromo'));
const BlogSection = dynamic(() => import('@/components/BlogSection'));
const TestSeriesSection = dynamic(() => import('@/components/TestSeriesSection'));
const WhyChooseExamBoost = dynamic(() => import('@/components/WhyChooseExamBoost'));

export default function Home() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#060D1A] font-sans selection:bg-[#164A83] selection:text-white relative overflow-x-clip flex flex-col">
            <Hero />
            <Testimonials />
            <Categories />
            <WhyChooseExamBoost />
            <TestSeriesSection />
            <Features />
            <DashboardPreview />
            <FreeTests />
            <Pricing />
            <Banners />
            <AppPromo />
            <BlogSection />
        </div>
    );
}
