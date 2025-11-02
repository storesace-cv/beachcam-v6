import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Users, Award } from "lucide-react";

interface AboutSectionProps {
  title: string;
  description: string;
  surfDaysLabel: string;
  waveSizeLabel: string;
  locationTitle: string;
  locationDescription: string;
  communityTitle: string;
  communityDescription: string;
  wavesTitle: string;
  wavesDescription: string;
}

export const AboutSection = ({ title, description, surfDaysLabel, waveSizeLabel, locationTitle, locationDescription, communityTitle, communityDescription, wavesTitle, wavesDescription }: AboutSectionProps) => {
  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-br from-[#0077B6] via-[#0088CC] to-[#00B4D8] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bebas font-bold mb-6 text-white tracking-wide">
              {title}
            </h2>
            <p className="text-lg text-white/90 mb-6 leading-relaxed font-inter">
              {description}
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/25">
                <div className="text-3xl font-bebas font-bold text-white mb-2">300+</div>
                <div className="text-white/80 font-oswald text-sm">{surfDaysLabel}</div>
              </div>
              <div className="text-center bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/25">
                <div className="text-3xl font-bebas font-bold text-white mb-2">2-8ft</div>
                <div className="text-white/80 font-oswald text-sm">{waveSizeLabel}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/25 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 border border-white/30">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bebas font-bold mb-2 text-white tracking-wide">{locationTitle}</h3>
                  <p className="text-white/80 font-inter">
                    {locationDescription}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/25 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 border border-white/30">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bebas font-bold mb-2 text-white tracking-wide">{communityTitle}</h3>
                  <p className="text-white/80 font-inter">
                    {communityDescription}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/25 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 border border-white/30">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bebas font-bold mb-2 text-white tracking-wide">{wavesTitle}</h3>
                  <p className="text-white/80 font-inter">
                    {wavesDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
