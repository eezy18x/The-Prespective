import { motion } from "framer-motion";
import { keyBullets } from "@/data/newsData";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-foreground text-primary-foreground">
      <div className="absolute inset-0">
        <img
          src="https://media.cnn.com/api/v1/images/stellar/prod/2026-03-02t170157z-1768618410-rc2hwjanry2q-rtrmadp-3-iran-crisis.jpg?c=16x9&q=w_1280,c_fill"
          alt="Aftermath of strikes in Tehran, Iran"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/70 to-foreground/30" />
      </div>

      <div className="relative container mx-auto px-4 pt-12 pb-10 md:pt-20 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary px-3 py-1 text-primary-foreground text-[11px] font-bold tracking-[0.15em] uppercase font-sans rounded-sm">
              Live Updates
            </span>
            <span className="text-primary-foreground/60 text-xs font-sans">169 Posts</span>
          </div>

          <Link to="/article/1" className="block group">
            <h2 className="font-display text-3xl md:text-5xl lg:text-[3.5rem] font-bold text-primary-foreground leading-[1.1] mb-4 tracking-tight group-hover:underline decoration-2 underline-offset-4">
              Trump warns Iran about larger strikes as US urges Americans to depart region
            </h2>
          </Link>

          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed mb-8 max-w-2xl font-sans">
            The president said the military operation is projected to last four to five weeks, but it could go longer.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-2.5 max-w-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {keyBullets.map((bullet, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="flex gap-2.5 items-start border-l-2 border-primary/60 pl-3 py-0.5"
            >
              <p className="text-sm text-primary-foreground/80 font-sans">
                <span className="font-bold text-primary-foreground">{bullet.label}: </span>
                {bullet.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
