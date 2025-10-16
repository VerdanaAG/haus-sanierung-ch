import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { sanierungsbereiche } from '../data/sanierungsbereiche';

export default function Sanierungsbereiche() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Unsere Sanierungsleistungen
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Von der Dachsanierung bis zur energetischen Gebäudehülle - wir bieten umfassende Lösungen für Ihr Sanierungsprojekt in der ganzen Schweiz.
            </p>
          </div>
        </div>
      </div>

      {/* Sanierungsbereiche Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sanierungsbereiche.map((bereich) => {
            const Icon = bereich.icon;
            return (
              <Link
                key={bereich.id}
                to={`/sanierung/${bereich.slug}`}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {bereich.title}
                </h3>
                
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {bereich.description}
                </p>
                
                <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                  Mehr erfahren
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Warum Verdana AG für Ihre Sanierung?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Als etabliertes Schweizer Bauunternehmen verbinden wir Tradition mit Innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: '15+ Jahre Erfahrung',
                description: 'Über 500 erfolgreich abgeschlossene Sanierungsprojekte'
              },
              {
                title: 'Komplettservice',
                description: 'Von der Planung bis zur Ausführung - alles aus einer Hand'
              },
              {
                title: 'Nachhaltig',
                description: 'Energieeffiziente Lösungen für langfristige Kosteneinsparungen'
              },
              {
                title: 'Transparent',
                description: 'Faire Preise und klare Kommunikation während des gesamten Projekts'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <CheckCircle className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
            Bereit für Ihre Sanierung?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Kontaktieren Sie uns für ein kostenloses und unverbindliches Beratungsgespräch
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/kontakt"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground font-bold rounded-lg hover:bg-accent/90 transition-all shadow-lg"
            >
              Jetzt Anfrage senden
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a
              href="tel:0445524455"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition-all shadow-lg"
            >
              044 552 44 55
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

