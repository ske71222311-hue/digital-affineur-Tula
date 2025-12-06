"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import BlogCard from "../components/BlogCard";
import ShareButtons from "../components/ShareButtons";
import { Article, categories } from "../data";

// Компоненты для ReactMarkdown
const MarkdownComponents = {
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    if (!props.src) return null;
    return (
      <span className="block my-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={props.src}
          alt={props.alt || "Изображение статьи"}
          className="w-full h-auto rounded-2xl border border-border"
          style={{ objectFit: "cover" }}
        />
        {props.alt && (
          <span className="block text-center text-foreground-muted text-sm mt-3 italic">
            {props.alt}
          </span>
        )}
      </span>
    );
  },
};

interface ArticleContentProps {
  article: Article;
  relatedArticles: Article[];
}

export default function ArticleContent({ article, relatedArticles }: ArticleContentProps) {
  const categoryColor = categories.find((c) => c.slug === article.category.slug)?.color || "#3B82F6";
  const siteUrl = "https://airipening.ru";

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background transition-colors">
      <Header />

      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero */}
        <div
          className="relative py-16 bg-card"
          style={{
            background: `linear-gradient(135deg, ${categoryColor}08 0%, var(--card) 100%)`,
          }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-foreground-muted mb-8">
                <Link href="/blog" className="hover:text-foreground transition-colors">
                  Блог
                </Link>
                <span>/</span>
                <Link
                  href={`/blog/category/${article.category.slug}`}
                  className="hover:text-foreground transition-colors"
                  style={{ color: categoryColor }}
                >
                  {article.category.name}
                </Link>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span
                  className="px-4 py-1.5 rounded-full text-sm font-medium"
                  style={{
                    background: `${categoryColor}15`,
                    color: categoryColor,
                    border: `1px solid ${categoryColor}30`,
                  }}
                >
                  {article.category.name}
                </span>
                <span className="text-foreground-muted">{formatDate(article.date)}</span>
                <span className="text-foreground-muted">⏱ {article.readTime}</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
                {article.title}
              </h1>

              {/* Description */}
              <p className="text-lg text-foreground-muted mb-8">
                {article.description}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                  style={{
                    background: `${categoryColor}15`,
                    border: `1px solid ${categoryColor}30`,
                  }}
                >
                  {article.image}
                </div>
                <div>
                  <p className="text-foreground font-medium">{article.author.name}</p>
                  {article.author.role && (
                    <p className="text-foreground-muted text-sm">{article.author.role}</p>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Article */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1 prose prose-lg max-w-none dark:prose-invert
                prose-headings:text-foreground prose-headings:font-bold
                prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pb-3 prose-h2:border-b prose-h2:border-border
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4
                prose-p:text-foreground-muted prose-p:leading-relaxed
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                prose-strong:text-foreground prose-strong:font-semibold
                prose-ul:text-foreground-muted prose-ol:text-foreground-muted
                prose-li:marker:text-primary
                prose-blockquote:border-l-accent prose-blockquote:bg-card prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:not-italic
                prose-code:text-primary prose-code:bg-card prose-code:px-2 prose-code:py-0.5 prose-code:rounded prose-code:font-normal
                prose-pre:bg-card prose-pre:border prose-pre:border-border
                prose-table:border-collapse
                prose-th:bg-card prose-th:border prose-th:border-border prose-th:p-3
                prose-td:border prose-td:border-border prose-td:p-3
                prose-hr:border-border
              "
            >
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={MarkdownComponents}
              >
                {article.content}
              </ReactMarkdown>
            </motion.article>

            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="lg:sticky lg:top-24 space-y-8">
                {/* Share */}
                <div className="rounded-2xl p-6 bg-card border border-border">
                  <ShareButtons
                    url={`${siteUrl}/blog/${article.slug}`}
                    title={article.title}
                    description={article.description}
                  />
                </div>

                {/* Tags */}
                <div className="rounded-2xl p-6 bg-card border border-border">
                  <h4 className="text-foreground font-bold mb-4">Теги</h4>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/blog/tag/${encodeURIComponent(tag)}`}
                        className="px-3 py-1.5 rounded-full text-xs bg-background border border-border text-foreground-muted hover:text-foreground hover:bg-card-hover transition-all"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 rounded-2xl p-8 text-center bg-card border border-primary/20"
          >
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Готовы перестать терять деньги?
            </h3>
            <p className="text-foreground-muted mb-6">
              Проведём аудит вашего производства и покажем расчёт экономического эффекта
            </p>
            <Link
              href="/contacts"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-primary transition-transform hover:scale-105"
            >
              Обсудить аудит
              <span>→</span>
            </Link>
          </motion.div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="mt-20">
              <h2 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
                <span className="text-primary">📖</span>
                Связанные статьи
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((relatedArticle) => (
                  <BlogCard key={relatedArticle.id} article={relatedArticle} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
