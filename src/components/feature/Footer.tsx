interface FooterProps {
  description: string;
  quickLinks: string;
  menuCamera: string;
  menuConditions: string;
  menuAbout: string;
  menuCommunity: string;
  contactTitle: string;
  copyright: string;
}

export const Footer = ({ description, quickLinks, menuCamera, menuConditions, menuAbout, menuCommunity, contactTitle, copyright }: FooterProps) => {
  return (
    <footer className="bg-gray-900 text-white py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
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
            <p className="text-sm text-gray-400">
              {description}
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-3">{quickLinks}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#camera" className="text-gray-400 hover:text-white transition-colors">
                  {menuCamera}
                </a>
              </li>
              <li>
                <a href="#conditions" className="text-gray-400 hover:text-white transition-colors">
                  {menuConditions}
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                  {menuAbout}
                </a>
              </li>
              <li>
                <a href="#community" className="text-gray-400 hover:text-white transition-colors">
                  {menuCommunity}
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-3">{contactTitle}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Cabo Ledo, Angola</li>
              <li>120km ao sul de Luanda</li>
              <li>info@caboledo.surf</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Jorge Peixinho & Carpe Diem. {copyright}</p>
          <p className="mt-2">
            Business with Brains | <a href="https://bwb.pt" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">bwb.pt</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
