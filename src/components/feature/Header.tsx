import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Globe, Youtube } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languages = [
  { code: "pt", name: "Português" },
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "he", name: "עברית" },
];

interface HeaderProps {
  currentLang: string;
  onLanguageChange: (lang: string) => void;
  menuCamera: string;
  menuConditions: string;
  menuSurfguru: string;
  menuAbout: string;
  menuCommunity: string;
  youtubeButton: string;
}

export const Header = ({ currentLang, onLanguageChange, menuCamera, menuConditions, menuSurfguru, menuAbout, menuCommunity, youtubeButton }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-[var(--shadow-glass)] border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-600 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-40">
                <svg viewBox="0 0 48 48" className="w-full h-full">
                  <path d="M0 24 Q12 12 24 24 T48 24 L48 48 L0 48 Z" fill="rgba(255,255,255,0.3)"/>
                  <path d="M0 30 Q8 20 16 30 T32 30 Q40 20 48 30 L48 48 L0 48 Z" fill="rgba(255,255,255,0.2)"/>
                </svg>
              </div>
              <i className="ri-surfing-line text-xl md:text-2xl text-white relative z-10"></i>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm md:text-lg leading-tight tracking-wider uppercase" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.4)', letterSpacing: '1px' }}>Praia dos Surfistas</span>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-teal-400 rounded-full"></div>
                <span className="text-xs text-cyan-200 ml-1 font-bold tracking-widest" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>ANGOLA SURF</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("camera")}
              className={isScrolled ? "" : "text-white hover:text-white"}
            >
              {menuCamera}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("conditions")}
              className={isScrolled ? "" : "text-white hover:text-white"}
            >
              {menuConditions}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("surfguru")}
              className={isScrolled ? "" : "text-white hover:text-white"}
            >
              {menuSurfguru}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("about")}
              className={isScrolled ? "" : "text-white hover:text-white"}
            >
              {menuAbout}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("community")}
              className={isScrolled ? "" : "text-white hover:text-white"}
            >
              {menuCommunity}
            </Button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={isScrolled ? "ghost" : "glass"}
                  size="sm"
                  className={!isScrolled ? "text-white hover:text-white" : ""}
                >
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline ml-1">{currentLang.toUpperCase()}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-popover backdrop-blur-md">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => onLanguageChange(lang.code)}
                    className={currentLang === lang.code ? "bg-accent" : ""}
                  >
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* CTA Button */}
            <Button
              variant={isScrolled ? "default" : "hero"}
              size="sm"
              className={!isScrolled ? "text-white" : ""}
              asChild
            >
              <a
                href="https://www.youtube.com/watch?v=x0qPvQ18Z8A"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="h-4 w-4" />
                <span className="hidden md:inline ml-1">{youtubeButton}</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
