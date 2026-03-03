import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { NewsUpdate } from "@/data/newsData";

interface NewsCardProps {
  update: NewsUpdate;
  index: number;
}

const NewsCard = ({ update, index }: NewsCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
    >
      <Link
        to={`/article/${update.id}`}
        className="block story-card glass-card rounded-lg overflow-hidden group"
      >
        {update.isBreaking && (
          <div className="bg-primary/8 border-b border-primary/15 px-4 py-1.5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary live-pulse" />
            <span className="text-primary text-[10px] font-bold tracking-[0.15em] uppercase font-sans">
              Breaking
            </span>
          </div>
        )}

        <div className="p-4 md:p-5">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="text-muted-foreground text-xs font-sans font-medium">
              {update.timestamp}
            </span>
            {update.category && (
              <span className="bg-primary/8 text-primary text-[10px] font-bold tracking-[0.12em] uppercase px-2 py-0.5 rounded-sm font-sans">
                {update.category}
              </span>
            )}
          </div>

          <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-2 leading-tight group-hover:text-primary transition-colors duration-200">
            {update.title}
          </h3>

          {update.imageUrl && (
            <div className="relative rounded overflow-hidden mb-3 aspect-video">
              <img
                src={update.imageUrl}
                alt={update.imageCaption || update.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                loading="lazy"
              />
              {update.imageCaption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent px-3 py-2">
                  <p className="text-[11px] text-primary-foreground/80 font-sans italic">
                    {update.imageCaption}
                  </p>
                </div>
              )}
            </div>
          )}

          <p className="text-muted-foreground text-sm leading-relaxed font-sans line-clamp-3">
            {update.content}
          </p>

          <span className="inline-block mt-3 text-primary text-sm font-sans font-medium group-hover:underline">
            Read full story →
          </span>
        </div>
      </Link>
    </motion.article>
  );
};

export default NewsCard;
