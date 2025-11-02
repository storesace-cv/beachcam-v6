import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Waves, Wind, Thermometer, Eye, ExternalLink } from "lucide-react";

interface SurfConditionsSectionProps {
  title: string;
  description: string;
  ctaText: string;
  ctaSubtext: string;
  waves: string;
  wavesLabel: string;
  wavesHeight: string;
  wavesPeriod: string;
  wind: string;
  windLabel: string;
  windValue: string;
  windStatus: string;
  temperature: string;
  temperatureLabel: string;
  temperatureValue: string;
  temperatureWater: string;
  visibility: string;
  visibilityLabel: string;
  visibilityValue: string;
  visibilityStatus: string;
}

export const SurfConditionsSection = ({ title, description, ctaText, ctaSubtext, waves, wavesLabel, wavesHeight, wavesPeriod, wind, windLabel, windValue, windStatus, temperature, temperatureLabel, temperatureValue, temperatureWater, visibility, visibilityLabel, visibilityValue, visibilityStatus }: SurfConditionsSectionProps) => {
  return (
    <section id="conditions" className="py-16 md:py-24 bg-gradient-to-br from-[#0077B6] via-[#0088CC] to-[#00B4D8] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bebas font-bold mb-4 text-white tracking-wide">
            {title}
          </h2>
          <p className="text-lg text-white/90 font-inter">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/25 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <Waves className="h-8 w-8 text-white mb-4" />
            <h3 className="text-lg font-bebas text-white tracking-wide mb-1">{waves}</h3>
            <p className="text-sm text-white/70 mb-4 font-oswald">{wavesLabel}</p>
            <p className="text-2xl font-bebas font-bold text-white">{wavesHeight}</p>
            <p className="text-sm text-white/80 font-inter">{wavesPeriod}</p>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/25 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <Wind className="h-8 w-8 text-white mb-4" />
            <h3 className="text-lg font-bebas text-white tracking-wide mb-1">{wind}</h3>
            <p className="text-sm text-white/70 mb-4 font-oswald">{windLabel}</p>
            <p className="text-2xl font-bebas font-bold text-white">{windValue}</p>
            <p className="text-sm text-white/80 font-inter">{windStatus}</p>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/25 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <Thermometer className="h-8 w-8 text-white mb-4" />
            <h3 className="text-lg font-bebas text-white tracking-wide mb-1">{temperature}</h3>
            <p className="text-sm text-white/70 mb-4 font-oswald">{temperatureLabel}</p>
            <p className="text-2xl font-bebas font-bold text-white">{temperatureValue}</p>
            <p className="text-sm text-white/80 font-inter">{temperatureWater}</p>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/25 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <Eye className="h-8 w-8 text-white mb-4" />
            <h3 className="text-lg font-bebas text-white tracking-wide mb-1">{visibility}</h3>
            <p className="text-sm text-white/70 mb-4 font-oswald">{visibilityLabel}</p>
            <p className="text-2xl font-bebas font-bold text-white">{visibilityValue}</p>
            <p className="text-sm text-white/80 font-inter">{visibilityStatus}</p>
          </div>
        </div>

        <div id="surfguru" className="text-center">
          <Button 
            variant="outline" 
            size="lg" 
            className="bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/30 hover:border-white/40 font-oswald tracking-wide"
            asChild
          >
            <a
              href="https://www.surfguru.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              {ctaText}
              <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <p className="text-sm text-white/80 mt-4 font-inter">
            {ctaSubtext}
          </p>
        </div>
      </div>
    </section>
  );
};
