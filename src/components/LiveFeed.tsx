import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { newsUpdates } from "@/data/newsData";
import NewsCard from "@/components/NewsCard";
import { RefreshCw } from "lucide-react";

const LiveFeed = () => {
  const [lastRefresh, setLastRefresh] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 30 * 60 * 1000); // 30 minutes
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3"
        >
          <h2 className="font-display text-2xl font-bold text-foreground">Latest Updates</h2>
          <div className="flex items-center gap-1.5 bg-primary/8 border border-primary/15 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-primary live-pulse" />
            <span className="text-primary text-[10px] font-bold font-sans uppercase tracking-wider">
              Live
            </span>
          </div>
          <span className="text-muted-foreground text-xs font-sans">
            {newsUpdates.length} updates
          </span>
        </motion.div>

        <div className="flex items-center gap-2 text-muted-foreground text-xs font-sans">
          <RefreshCw size={12} />
          <span className="hidden sm:block">
            Last updated: {lastRefresh.toLocaleTimeString()}
          </span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {newsUpdates.map((update, i) => (
          <NewsCard key={update.id} update={update} index={i} />
        ))}
      </div>
    </section>
  );
};

export default LiveFeed;
