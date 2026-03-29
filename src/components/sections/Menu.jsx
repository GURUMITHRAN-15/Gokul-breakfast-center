import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Coffee, Soup, UtensilsCrossed, Star, ChefHat } from "lucide-react";

const WA_NUMBER = "919952630812";

const menuItems = [
  { id: 1, name: "Idli (2 pcs)", price: "30", desc: "Soft, steamed rice cakes served with hot sambar and fresh coconut chutney.", rating: 4.8, icon: <UtensilsCrossed />, category: "Classic" },
  { id: 2, name: "Plain Dosa", price: "40", desc: "Crispy golden dosa with a perfectly fermented batter, served with two chutneys.", rating: 4.7, icon: <ChefHat />, category: "Signature" },
  { id: 3, name: "Masala Dosa", price: "60", desc: "Crispy dosa filled with spiced potato masala, served with sambar and chutney.", rating: 4.9, icon: <ChefHat />, category: "Signature" },
  { id: 4, name: "Ven Pongal", price: "50", desc: "Creamy rice and moong dal with ghee, cumin, and black pepper. A morning staple.", rating: 4.8, icon: <Soup />, category: "Wholesome" },
  { id: 5, name: "Upma", price: "35", desc: "Fluffy semolina with tempered spices, vegetables, and a squeeze of fresh lemon.", rating: 4.6, icon: <Soup />, category: "Filling" },
  { id: 6, name: "Filter Coffee", price: "20", desc: "Traditional South Indian decoction coffee, frothy and perfectly sweetened.", rating: 5.0, icon: <Coffee />, category: "Add-On" },
  { id: 7, name: "Set Dosa (3 pcs)", price: "55", desc: "Soft, thick mini dosas with a gentle sponge texture — served in a set of three.", rating: 4.7, icon: <ChefHat />, category: "Special" },
  { id: 8, name: "Sambar Vada", price: "45", desc: "Crispy lentil donuts dunked in hot sambar — a classic that never disappoints.", rating: 4.8, icon: <UtensilsCrossed />, category: "Wholesome" },
];

const MenuCard = ({ item }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [15, -15]), { stiffness: 400, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-15, 15]), { stiffness: 400, damping: 25 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, perspective: 1200 }}
      className="relative group h-full"
    >
      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-primary/5 h-full flex flex-col transition-all duration-500 group-hover:shadow-[0_40px_80px_rgba(58,31,13,0.15)] group-hover:bg-background/40">
        <div className="bg-primary/5 w-16 h-16 rounded-3xl flex items-center justify-center text-primary mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
          {item.icon}
        </div>
        
        <div className="mb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-black text-primary/40 mb-2 block">{item.category}</span>
          <div className="flex justify-between items-start gap-4">
            <h3 className="text-2xl font-display font-black text-accent leading-tight">{item.name}</h3>
            <div className="text-2xl font-black text-primary flex items-start">
              <span className="text-sm mr-0.5 mt-1">₹</span>{item.price}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className={i < Math.floor(item.rating) ? "fill-secondary text-secondary" : "text-gray-100"} />
          ))}
          <span className="text-xs font-black ml-2 text-accent/20 tracking-widest">{item.rating}</span>
        </div>
        
        <p className="text-accent/60 leading-relaxed flex-grow text-sm md:text-base">
          {item.desc}
        </p>
        
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 w-full py-4 bg-accent text-white font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl shadow-accent/20"
          onClick={() => window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("I want to order " + item.name)}`, "_blank")}
        >
          Add to Order
        </motion.button>
      </div>
    </motion.div>
  );
};

const Menu = () => {
  return (
    <section id="menu" className="py-32 bg-background relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[140px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
             <div className="h-0.5 w-12 bg-primary/20" />
             <span className="text-primary font-black tracking-[0.4em] uppercase text-[10px]">Fresh From The Kitchen</span>
             <div className="h-0.5 w-12 bg-primary/20" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl font-display font-black text-accent mt-4 tracking-tight"
          >
            Morning Favorites
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-10 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <MenuCard item={item} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-24 text-center">
          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi, I want to place a breakfast order.")}`, "_blank")}
            className="inline-flex items-center gap-4 bg-primary text-white px-12 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-[0_25px_60px_rgba(244,114,11,0.3)] hover:shadow-[0_35px_80px_rgba(244,114,11,0.4)] transition-all"
          >
            Explore Full Menu on WhatsApp
          </motion.button>
        </div>
      </div>

      {/* Side background logo watermark */}
      <img 
        src="/images/logo.png" 
        className="absolute top-1/2 left-4 -translate-y-1/2 h-[80%] opacity-[0.03] pointer-events-none brightness-0" 
        alt=""
      />
    </section>
  );
};

export default Menu;
