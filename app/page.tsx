import HeroSection from "@/components/home/HeroSection";
import EventImageSlider from "@/components/home/EventImageSlider";
import AboutSection from "@/components/home/AboutSection";
import EventsPreview from "@/components/home/EventsPreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import StatsSection from "@/components/home/StatsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EventImageSlider />
      <AboutSection />
      <StatsSection />
      <EventsPreview />
      <GalleryPreview />
    </>
  );
}
