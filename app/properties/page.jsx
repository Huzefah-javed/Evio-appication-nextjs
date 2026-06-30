import { HeroSearch } from "@/Components/HeroSearch";
import { AvailableForRent } from "@/Sections/AvaiableForRent";
import { HeroSection } from "@/Sections/HeroSection";
import { PropertiesForSale } from "@/Sections/PropertiseForSale";
import { TopProperties } from "@/Sections/TopProperties";


export default function Properties () {
  return (
    <>
      <HeroSection
        Heading={<HeroSearch />}
        height={"min-h-[80vh]"}
        bgLink="/properties.webp"
      />

      <TopProperties />
      <PropertiesForSale />
      <AvailableForRent />

    </>
  );
};