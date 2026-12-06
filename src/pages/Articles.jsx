import { useState } from 'react';
import { ArticleCard, FeaturedArticle, FilterBar } from '../components/Cards.jsx';
import { PageHero } from '../components/Visuals.jsx';
import { articles, featuredArticle } from '../data/articles.js';

const filters = [['All'], ['Backend', 'layers'], ['Data Engineering', 'database'], ['System Design', 'network'], ['Learning Notes', 'book']];

export default function Articles() {
  const [filter, setFilter] = useState('All');
  const displayed = filter === 'All' ? articles : articles.filter(article => article.category === filter);
  return (
    <>
      <PageHero eyebrow="Articles" title="Articles &" accent="Notes" art="hero-articles"
        description="Sharing backend engineering, system design, and data engineering learnings from real projects and daily practice." />
      <FeaturedArticle article={featuredArticle} />
      <section className="article-list" aria-label="Articles" data-stage="3">
        <FilterBar filters={filters} active={filter} onChange={setFilter} label="Filter articles" />
        <p className="visually-hidden" role="status">{displayed.length} articles</p>
        <div className="card-grid article-grid">{displayed.map(article => <ArticleCard key={article.slug} article={article} />)}</div>
      </section>
    </>
  );
}
