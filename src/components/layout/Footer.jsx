import { Heart } from "lucide-react";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const WA_NUMBER = "919952630812";
const WA_MSG = encodeURIComponent("Hi, I want to place a bulk breakfast order.");

const Footer = () => {
  return (
    <footer className="bg-accent text-cream pt-24 pb-12 px-[4vw]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-block mb-8">
              <img 
                src="/images/logo.png" 
                alt="Gokul Breakfast Center" 
                className="h-16 md:h-20 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="text-cream/60 text-lg leading-relaxed max-w-md mb-8">
              Authentic South Indian breakfast served fresh every morning in Pondicherry. Made with tradition, love, and the finest ingredients.
            </p>
            <div className="flex gap-4">
              {[<InstagramIcon />, <TwitterIcon />].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-full hover:bg-primary/20 hover:text-primary transition-all duration-300">
                  {Icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-primary font-black uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[["#home", "Home"], ["#menu", "Menu"], ["#location", "Location"], ["#contact", "Bulk Order"]].map(([href, label]) => (
                <li key={label}>
                  <a href={href} className="text-cream/50 hover:text-white transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-primary font-black uppercase tracking-widest text-xs mb-8">Say Hello</h4>
            <ul className="space-y-4 text-cream/50 transition-colors">
              <li>No.75, Kamaraj Salai, Thavalakuppam</li>
              <li>Pondicherry, India</li>
              <li>
                <a href="tel:+919952630812" className="hover:text-white transition-colors">+91 99526 30812</a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-black flex items-center gap-2 hover:translate-x-1 transition-transform"
                >
                  WhatsApp Order <span className="text-lg">→</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-cream/30 uppercase tracking-widest">
            © {new Date().getFullYear()} Gokul Breakfast Center • Pondicherry
          </p>
          <p className="text-xs text-cream/30 flex items-center gap-2 uppercase tracking-widest">
            Handcrafted with <Heart size={14} className="text-primary fill-primary" /> by <span className="text-cream/80 font-black">Gurumithran</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
