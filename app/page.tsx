import { AddedPhotos } from "@/components/home/added-photos";
import { FabricStory } from "@/components/home/fabric-story";
import { HomeHero } from "@/components/home/home-hero";
import { InstagramSection } from "@/components/home/instagram-section";
import { LookbookIndex } from "@/components/home/lookbook-index";
import { BrandStory } from "@/components/home/brand-story";
import { ShopByColor } from "@/components/home/shop-by-color";
import { siteConfig } from "@/lib/constants/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Zia Collections — Your Modesty Hub",
  },
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <AddedPhotos />
      <LookbookIndex />
      <FabricStory />
      <ShopByColor />
      <InstagramSection />
      <BrandStory />
    </>
  );
}
