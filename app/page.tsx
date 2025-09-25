import { HeroSection } from "@/components/hero-section";
import { DashboardPreview } from "@/components/dashboard-preview";
import { AnimatedSection } from "@/components/animated-section";

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden pb-4 relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0040ff] via-[#41b0ff] to-white opacity-70"></div>

      {/* Square Pattern */}
      <div
        className="absolute inset-0 
        bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><rect width=%2260%22 height=%2260%22 fill=%22white%22 fill-opacity=%220.05%22/></svg>')] 
        opacity-30 bg-repeat"
        style={{ backgroundSize: "60px 60px" }}
      ></div>

      {/* White Fade Overlay (bottom + right fix) */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white"></div>

      {/* Content */}
      <div className="relative z-10">
        <main className="max-w-full relative">
          <HeroSection />

          {/* Dashboard Preview Wrapper */}
          <div className="absolute bottom-[-150px] md:bottom-[80px] left-1/2 transform -translate-x-1/2 z-30">
            <AnimatedSection>
              <DashboardPreview />
            </AnimatedSection>
          </div>
        </main>
      </div>
    </div>
  );
}
