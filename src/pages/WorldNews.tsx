import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { RefreshCw, Globe } from "lucide-react";
import NavBar from "@/components/NavBar";
import BreakingBanner from "@/components/BreakingBanner";
import { worldNewsArticles } from "@/data/worldNewsData";

const WorldNews = () => {
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const categories = ["All", ...Array.from(new Set(worldNewsArticles.map((a) => a.category)))];
  const filtered = selectedCategory === "All"
    ? worldNewsArticles
    : worldNewsArticles.filter((a) => a.category === selectedCategory);

  const heroArticle = worldNewsArticles[0];
  const restArticles = filtered.filter((a) => a.id !== heroArticle.id);

  return (
    <div className="min-h-screen bg-background">
      <BreakingBanner />
      <NavBar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-foreground text-primary-foreground">
        <div className="absolute inset-0">
          {heroArticle.imageUrl && (
            <img
              src={heroArticle.imageUrl}
              alt={heroArticle.title}
              className="w-full h-full object-cover opacity-35"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/75 to-foreground/40" />
        </div>
        <div className="relative container mx-auto px-4 pt-10 pb-10 md:pt-16 md:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Globe size={16} className="text-primary" />
              <span className="text-primary-foreground/60 text-xs font-sans uppercase tracking-wider font-bold">
                World News
              </span>
              {heroArticle.timeAgo === "Live" && (
                <span className="flex items-center gap-1 bg-primary px-2 py-0.5 rounded text-[10px] font-bold font-sans uppercase text-primary-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground live-pulse" />
                  Live
                </span>
              )}
            </div>
            <Link to={`/article/${heroArticle.id}`} className="block group max-w-3xl">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground leading-tight mb-3 group-hover:underline decoration-2 underline-offset-4">
                {heroArticle.title}
              </h2>
              <p className="text-primary-foreground/70 text-base md:text-lg font-sans leading-relaxed max-w-2xl">
                {heroArticle.summary}
              </p>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold font-sans uppercase tracking-wider transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-accent text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles grid */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-xl font-bold text-foreground">
            {selectedCategory === "All" ? "All Stories" : selectedCategory}
          </h3>
          <div className="flex items-center gap-2 text-muted-foreground text-xs font-sans">
            <RefreshCw size={12} />
            <span className="hidden sm:block">
              Updated: {lastRefresh.toLocaleTimeString()}
            </span>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {restArticles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
            >
              <Link
                to={`/article/${article.id}`}
                className="block story-card glass-card rounded-lg overflow-hidden group"
              >
                {article.imageUrl && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-primary/8 text-primary text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-sm font-sans">
                      {article.category}
                    </span>
                    <span className="text-muted-foreground text-xs font-sans">
                      {article.timeAgo}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-foreground leading-snug mb-2 group-hover:text-primary transition-colors duration-200">
                    {article.title}
                  </h4>
                  <p className="text-muted-foreground text-sm font-sans line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                  <span className="inline-block mt-3 text-primary text-sm font-sans font-medium group-hover:underline">
                    Read more →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted-foreground text-xs font-sans">
            Content sourced from BBC & CNN. For informational purposes only.
          </p>
          <p className="text-muted-foreground text-xs font-sans">
            The Perspective © 2026
          </p>
        </div>
      </footer>
    </div>
  );
};

export default WorldNews;
