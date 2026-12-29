import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { JournalCard } from '@/components/journal/ArticleCard';
import { journalArticles } from '@/data/journal';

export function JournalPreview() {
  return (
    <section aria-labelledby="journal-preview-heading" className="home-panel journal-notes">
      <div className="wrap">
        <h2 id="journal-preview-heading" className="section-title text-center">From our journal</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-10">
          {journalArticles.slice(0, 3).map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.07}>
              <JournalCard article={article} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/journal" className="btn btn-outline">Read all stories</Link>
        </div>
      </div>
    </section>
  );
}
