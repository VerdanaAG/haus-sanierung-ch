import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { blogArticles } from '../data/blogArticles';

export default function Ratgeber() {
  const categories = [...new Set(blogArticles.map(article => article.category))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Ratgeber Haussanierung
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Expertenwissen rund um Sanierung, Renovation und Energieeffizienz. 
            Profitieren Sie von unserer 15-jährigen Erfahrung.
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold">
            Alle
          </button>
          {categories.map(category => (
            <button
              key={category}
              className="px-4 py-2 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogArticles.map(article => (
            <article
              key={article.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              {/* Article Image */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={article.image || '/images/hero-background.jpg'}
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                {/* Category & Read Time */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded">
                    {article.category}
                  </span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {article.readTime}
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {article.title}
                </h2>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Read More Link */}
                <Link
                  to={`/ratgeber/${article.slug}`}
                  className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors"
                >
                  Weiterlesen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>

                {/* Date */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-500">
                    {new Date(article.date).toLocaleDateString('de-CH', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Haben Sie Fragen zur Sanierung?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Unsere Experten beraten Sie gerne kostenlos und unverbindlich.
          </p>
          <Link
            to="/kontakt"
            className="inline-flex items-center px-8 py-4 bg-accent text-accent-foreground font-bold text-lg rounded-lg hover:bg-accent/90 transition-all shadow-lg"
          >
            Jetzt Beratung anfragen
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

