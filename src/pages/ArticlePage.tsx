import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { newsUpdates } from "@/data/newsData";
import { worldNewsArticles } from "@/data/worldNewsData";
import NavBar from "@/components/NavBar";

const ArticlePage = () => {
  const { id } = useParams<{ id: string }>();

  // Search in both data sources
  const newsItem = newsUpdates.find((n) => n.id === id);
  const worldItem = worldNewsArticles.find((n) => n.id === id);

  const article = newsItem
    ? {
        title: newsItem.title,
        content: newsItem.content,
        imageUrl: newsItem.imageUrl,
        imageCaption: newsItem.imageCaption,
        category: newsItem.category,
        timestamp: newsItem.timestamp,
        isBreaking: newsItem.isBreaking,
      }
    : worldItem
    ? {
        title: worldItem.title,
        content: worldItem.fullContent,
        imageUrl: worldItem.imageUrl,
        imageCaption: undefined,
        category: worldItem.category,
        timestamp: worldItem.timeAgo,
        isBreaking: worldItem.timeAgo === "Live",
      }
    : null;

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <NavBar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold font-display text-foreground mb-4">Article not found</h2>
          <Link to="/" className="text-primary font-sans font-medium hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <article className="container mx-auto px-4 py-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to={worldItem ? "/world" : "/"}
            className="inline-flex items-center gap-2 text-primary font-sans text-sm font-medium mb-6 hover:underline"
          >
            <ArrowLeft size={16} />
            Back to {worldItem ? "World News" : "Home"}
          </Link>

          <div className="flex items-center gap-3 mb-4 flex-wrap">
            {article.isBreaking && (
              <span className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary text-xs font-bold font-sans uppercase tracking-wider px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-primary live-pulse" />
                Breaking
              </span>
            )}
            {article.category && (
              <span className="flex items-center gap-1 text-muted-foreground text-xs font-sans">
                <Tag size={12} />
                {article.category}
              </span>
            )}
            <span className="flex items-center gap-1 text-muted-foreground text-xs font-sans">
              <Clock size={12} />
              {article.timestamp}
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-foreground leading-tight mb-6">
            {article.title}
          </h1>

          {article.imageUrl && (
            <div className="rounded-lg overflow-hidden mb-6 aspect-video">
              <img
                src={article.imageUrl}
                alt={article.imageCaption || article.title}
                className="w-full h-full object-cover"
              />
              {article.imageCaption && (
                <p className="text-xs text-muted-foreground font-sans italic mt-2 px-1">
                  {article.imageCaption}
                </p>
              )}
            </div>
          )}

          <div className="prose prose-lg max-w-none">
            {article.content.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-foreground/85 text-base md:text-lg leading-relaxed font-sans mb-4"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="border-t border-border mt-10 pt-6">
            <p className="text-muted-foreground text-xs font-sans">
              Content sourced from CNN & BBC. For informational purposes only.
            </p>
          </div>
        </motion.div>
      </article>
    </div>
  );
};

export default ArticlePage;
