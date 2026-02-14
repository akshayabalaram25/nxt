import { PrismaClient } from "@prisma/client";
import HeroSection from "@/components/landing/HeroSection";
import WhyUs from "@/components/landing/WhyUs";
import BentoGrid from "@/components/landing/BentoGrid";
import FeaturedProducts from "@/components/landing/FeaturedProducts";
import PromoBanner from "@/components/landing/PromoBanner";
import Testimonials from "@/components/landing/Testimonials";
import BrandStory from "@/components/landing/BrandStory";
import Newsletter from "@/components/landing/Newsletter";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

const prisma = new PrismaClient();

export default async function Home() {
  const featuredProduct = await prisma.product.findFirst({
    where: { isFeatured: true, status: 'active' },
  });

  const newArrivals = await prisma.product.findMany({
    where: { isNew: true, status: 'active' },
    take: 4,
    orderBy: { createdAt: 'desc' }
  });

  // Fallback if no featured product
  const heroProduct = featuredProduct || await prisma.product.findFirst({ where: { status: 'active' } });

  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection featuredProduct={heroProduct as any} />
      <ScrollAnimation><WhyUs /></ScrollAnimation>
      <ScrollAnimation><BentoGrid /></ScrollAnimation>
      <ScrollAnimation><FeaturedProducts products={newArrivals as any[]} /></ScrollAnimation>
      <ScrollAnimation><PromoBanner /></ScrollAnimation>
      <ScrollAnimation><Testimonials /></ScrollAnimation>
      <ScrollAnimation><BrandStory /></ScrollAnimation>
      <ScrollAnimation><Newsletter /></ScrollAnimation>
    </main>
  );
}
