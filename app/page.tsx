import AnimatedBackground from "@/components/effects/AnimatedBackground";
import CollegeDetails from "@/components/home/CollegeDetails";
import CommitteeSection from "@/components/home/CommitteeSection";
import EventsSection from "@/components/home/EventsSection";
import HighlightsStrip from "@/components/home/HighlightsStrip";
import TeamPhotoSection from "@/components/home/TeamPhotoSection";

export default function HomePage() {
  return (
    <>
      {/* Fixed layer behind the page */}
      <AnimatedBackground />

      {/* Content scrolls on top of the background, below the fixed navbar.
          Sections are spaced 48px apart on phone and 80px apart on laptop. */}
      <div className="relative z-10 flex w-full flex-col gap-12 pt-[var(--navbar-height)] lg:gap-20">
        <TeamPhotoSection />
        <HighlightsStrip />
        <EventsSection />
        <CommitteeSection />
        <CollegeDetails />
      </div>
    </>
  );
}
