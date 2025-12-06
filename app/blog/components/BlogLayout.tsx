"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import BlogCard from "./BlogCard";
import { categories, getPopularArticles, getAllTags, searchArticles } from "../data";

interface BlogLayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
}

export default function BlogLayout({ children, showSidebar = true }: BlogLayoutProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<ReturnType<typeof searchArticles>>([]);
  const [isSearching, setIsSearching] = useState(false);

  const popularArticles = getPopularArticles(4);
  const allTags = getAllTags().slice(0, 10);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length >= 2) {
      setIsSearching(true);
      const results = searchArticles(query);
      setSearchResults(results);
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background transition-colors">
      <Header />

      <main className="flex-1 pt-16 md:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className={`flex flex-col ${showSidebar ? "lg:flex-row" : ""} gap-12`}>
            {/* Main Content */}
            <div className={showSidebar ? "flex-1 lg:max-w-[calc(100%-320px)]" : "w-full"}>
              {children}
            </div>

            {/* Sidebar */}
            {showSidebar && (
              <aside className="w-full lg:w-80 flex-shrink-0">
                <div className="lg:sticky lg:top-24 space-y-8">
                  {/* Search */}
                  <div className="rounded-2xl p-6 bg-card border border-border">
                    <h3 className="text-foreground font-bold mb-4 flex items-center gap-2">
                      <span>🔍</span> Поиск
                    </h3>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => handleSearch(e.target.value)}
                        placeholder="Искать статьи..."
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder-foreground-muted focus:border-primary focus:outline-none transition-colors"
                      />
                      {isSearching && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-50 bg-card border border-border shadow-lg"
                        >
                          {searchResults.length > 0 ? (
                            <div className="max-h-80 overflow-y-auto">
                              {searchResults.map((article) => (
                                <Link
                                  key={article.id}
                                  href={`/blog/${article.slug}`}
                                  className="block p-4 hover:bg-card-hover transition-colors border-b border-border last:border-0"
                                  onClick={() => {
                                    setSearchQuery("");
                                    setIsSearching(false);
                                  }}
                                >
                                  <p className="text-foreground font-medium text-sm line-clamp-1">
                                    {article.title}
                                  </p>
                                  <p className="text-foreground-muted text-xs mt-1">
                                    {article.category.name} • {article.readTime}
                                  </p>
                                </Link>
                              ))}
                            </div>
                          ) : (
                            <div className="p-4 text-foreground-muted text-sm text-center">
                              Ничего не найдено
                            </div>
                          )}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="rounded-2xl p-6 bg-card border border-border">
                    <h3 className="text-foreground font-bold mb-4 flex items-center gap-2">
                      <span>📂</span> Категории
                    </h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/blog/category/${category.slug}`}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-card-hover transition-colors group"
                        >
                          <span
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                            style={{
                              background: `${category.color}15`,
                            }}
                          >
                            {category.icon}
                          </span>
                          <div className="flex-1">
                            <p
                              className="font-medium text-sm group-hover:text-primary transition-colors"
                              style={{ color: category.color }}
                            >
                              {category.name}
                            </p>
                            <p className="text-foreground-muted text-xs">{category.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Popular Articles */}
                  <div className="rounded-2xl p-6 bg-card border border-border">
                    <h3 className="text-foreground font-bold mb-4 flex items-center gap-2">
                      <span>🔥</span> Популярное
                    </h3>
                    <div className="space-y-1">
                      {popularArticles.map((article) => (
                        <BlogCard key={article.id} article={article} variant="compact" />
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="rounded-2xl p-6 bg-card border border-border">
                    <h3 className="text-foreground font-bold mb-4 flex items-center gap-2">
                      <span>🏷️</span> Теги
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {allTags.map((tag) => (
                        <Link
                          key={tag.name}
                          href={`/blog/tag/${encodeURIComponent(tag.name)}`}
                          className="px-3 py-1.5 rounded-full text-xs bg-background border border-border text-foreground-muted hover:text-foreground hover:bg-card-hover transition-all"
                        >
                          #{tag.name}
                          <span className="ml-1 opacity-50">({tag.count})</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Newsletter */}
                  <div className="rounded-2xl p-6 bg-card border border-primary/20">
                    <h3 className="text-foreground font-bold mb-2">📬 Подписка</h3>
                    <p className="text-foreground-muted text-sm mb-4">
                      Новые статьи раз в неделю
                    </p>
                    <form className="space-y-3">
                      <input
                        type="email"
                        placeholder="Ваш email"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder-foreground-muted focus:border-primary focus:outline-none transition-colors text-sm"
                      />
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105 bg-primary text-white"
                      >
                        Подписаться
                      </button>
                    </form>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

