import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-surfer.jpg";

interface HeroSectionProps {
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
}

export const HeroSection = ({ badge, title, subtitle, ctaText }: HeroSectionProps) => {
  const scrollToCamera = () => {
    const element = document.getElementById("camera");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-white">{badge}</span>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
          {title}
        </h1>
        <p className="text-xl md:text-2xl lg:text-4xl text-white/90 font-light mb-8 md:mb-12 drop-shadow-md animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          {subtitle}
        </p>
        <Button
          variant="hero"
          size="xl"
          onClick={scrollToCamera}
          className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 text-white"
        >
          <i className="ri-play-circle-line mr-2"></i>
          {ctaText}
          <ChevronDown className="h-5 w-5 ml-2 animate-bounce" />
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white/70" />
      </div>
    </section>
  );
};
