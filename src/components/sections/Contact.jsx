import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, MessageCircle, Calendar, User, ShoppingBag } from "lucide-react";

const WA_NUMBER = "919952630812";

const Contact = () => {
  const [form, setForm] = useState({ name: "", items: "", quantity: "", date: "" });

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    const { name, items, quantity, date } = form;
    let msg = `Hi, I want to place a bulk breakfast order.\n\n`;
    msg += `👤 Name: ${name || "Customer"}\n`;
    if (items) msg += `🍽 Items: ${items}\n`;
    if (quantity) msg += `📦 Quantity: ${quantity} plates\n`;
    if (date) msg += `📅 Date: ${date}\n`;
    msg += `\nKindly confirm availability. Thank you!`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section
      id="contact"
      className="py-32 bg-accent relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white/5 rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] border-4 border-primary/5 rounded-full pointer-events-none" />
      <img src="/images/logo.png" className="absolute top-1/2 left-4 h-full -translate-y-1/2 opacity-[0.02] filter brightness-0 invert" alt="" />

      <div className="max-w-7xl mx-auto px-[4vw] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <span className="text-primary font-black tracking-[0.4em] uppercase text-[10px] mb-6 block underline underline-offset-8">Gokul Bulk Serving</span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-display font-black leading-tight mb-8">
              Feeding a Crowd? <br />
              <span className="text-primary italic">We've Got You.</span>
            </h2>
            <p className="text-cream/60 text-lg md:text-xl font-medium leading-relaxed max-w-xl mb-12">
               From small office meetings to large weddings, our breakfast boxes are prepared with the same love as a single plate.
            </p>

            <ul className="mb-12 space-y-6">
              {[
                "Minimum order of 20 plates per visit",
                "Freshly prepared batches guaranteed",
                "Custom menu curation for your event",
                "Complimentary pickup arrangement",
                "Confirmed booking 1 day in advance",
              ].map((perk) => (
                <li key={perk} className="flex items-center gap-5 group">
                  <div className="w-10 h-10 min-w-[2.5rem] bg-emerald-500/20 text-emerald-500 flex items-center justify-center rounded-full group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                    ✓
                  </div>
                  <span className="text-lg text-cream/80 font-medium tracking-tight group-hover:text-white transition-colors">{perk}</span>
                </li>
              ))}
            </ul>

            <div className="flex gap-4 flex-wrap mt-12">
              <a
                href="tel:+919952630812"
                className="flex items-center gap-4 px-10 py-5 bg-white/5 border border-white/10 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-colors"
              >
                <Phone size={18} /> +91 99526 30812
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi! We need a bulk breakfast order.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-10 py-5 bg-emerald-500 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-500/25 transition-shadow"
              >
                <MessageCircle size={18} /> Chat via WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-background p-8 md:p-12 rounded-[3.5rem] shadow-2xl border border-primary/5"
          >
            <div className="flex justify-between items-start mb-10">
              <h3 className="text-3xl font-display font-black text-accent">Order Log</h3>
              <img src="/images/logo.png" className="h-10 w-auto brightness-0" alt="Gokul" />
            </div>

            <form onSubmit={handleWhatsAppOrder} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent/30 mb-2 block">Name</label>
                   <div className="relative">
                     <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/20" />
                     <input
                       type="text"
                       name="name"
                       placeholder="e.g. Ramesh Kumar"
                       onChange={handleChange}
                       className="w-full bg-accent/5 focus:bg-white border-0 focus:ring-2 focus:ring-primary/20 rounded-2xl py-4 pl-12 pr-6 text-accent font-medium placeholder:text-accent/10 transition-all outline-none"
                     />
                   </div>
                </div>
                <div>
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent/30 mb-2 block">Packs</label>
                   <div className="relative">
                     <ShoppingBag size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/20" />
                     <input
                       type="number"
                       name="quantity"
                       placeholder="Min. 20"
                       min="20"
                       onChange={handleChange}
                       className="w-full bg-accent/5 focus:bg-white border-0 focus:ring-2 focus:ring-primary/20 rounded-2xl py-4 pl-12 pr-6 text-accent font-medium placeholder:text-accent/10 transition-all outline-none"
                     />
                   </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent/30 mb-2 block">Service Date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/20" />
                  <input
                    type="date"
                    name="date"
                    min={today}
                    onChange={handleChange}
                    className="w-full bg-accent/5 focus:bg-white border-0 focus:ring-2 focus:ring-primary/20 rounded-2xl py-4 pl-12 pr-6 text-accent font-medium transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent/30 mb-2 block">Items Required</label>
                <textarea
                  name="items"
                  placeholder="e.g. 50 Idli, 30 Ven Pongal, 50 Filter Coffee..."
                  rows={4}
                  onChange={handleChange}
                  className="w-full bg-accent/5 focus:bg-white border-0 focus:ring-2 focus:ring-primary/20 rounded-[2rem] p-6 text-accent font-medium placeholder:text-accent/10 transition-all outline-none resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-6 bg-emerald-500 text-white font-black text-xs uppercase tracking-widest rounded-[2rem] shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-4 transition-shadow mt-6"
              >
                 Confirm Order via WhatsApp <Send size={18} />
              </motion.button>
              
              <p className="text-center text-[10px] font-black uppercase tracking-[0.1em] text-accent/10 pt-2">
                 ⚡ Confirmed in 15 minutes by Gokul Team
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
