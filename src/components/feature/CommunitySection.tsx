import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Facebook, Youtube, Mail, MessageCircle } from "lucide-react";
interface CommunitySectionProps {
  title: string;
  description: string;
  socialTitle: string;
  socialDescription: string;
  accommodationTitle: string;
  accommodationName: string;
  accommodationDescription: string;
  accommodationButton: string;
}
export const CommunitySection = ({
  title,
  description,
  socialTitle,
  socialDescription,
  accommodationTitle,
  accommodationName,
  accommodationDescription,
  accommodationButton
}: CommunitySectionProps) => {
  return <section id="community" className="py-16 md:py-24 bg-gradient-to-br from-[#0077B6] via-[#0088CC] to-[#00B4D8] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bebas font-bold mb-6 text-white tracking-wide">
            {title}
          </h2>
          <p className="text-lg text-white/90 font-inter">
            {description}
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white/15 backdrop-blur-md rounded-3xl p-8 border border-white/25 shadow-2xl">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bebas text-white tracking-wide">{socialTitle}</h3>
            <p className="text-white/80 font-inter">
              {socialDescription}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <a href="#" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center min-h-[120px]">
              <Facebook className="h-8 w-8 mb-2 text-white" />
              <span className="text-sm text-white font-oswald">Facebook</span>
            </a>
            
            <a href="https://wa.me/244923000000" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center min-h-[120px]">
              <MessageCircle className="h-8 w-8 mb-2 text-white" />
              <span className="text-sm text-white font-oswald">WhatsApp</span>
            </a>
            
            <a href="https://www.youtube.com/@surfangola" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center min-h-[120px]">
              <Youtube className="h-8 w-8 mb-2 text-white" />
              <span className="text-sm text-white font-oswald">YouTube</span>
            </a>
            
            <a href="mailto:info@surfangola.com" className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center min-h-[120px]">
              <Mail className="h-8 w-8 mb-2 text-white" />
              <span className="text-sm text-white font-oswald">Email</span>
            </a>
          </div>

          {/* Alojamento Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
            <h3 className="text-2xl font-bebas text-white tracking-wide mb-3">{accommodationTitle}</h3>
            <h4 className="text-xl font-oswald text-white mb-4">{accommodationName}</h4>
            <p className="text-white/80 font-inter mb-6">
              {accommodationDescription}
            </p>
            <a 
              href="https://resortcarpediem.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30 hover:bg-white/30 hover:border-white/45 transition-all duration-300 hover:scale-105 text-white font-oswald"
            >
              {accommodationButton}
            </a>
          </div>
        </div>
      </div>
    </section>;
};