import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Phone, Mail } from 'lucide-react';
import { sanierungsbereiche } from '../data/sanierungsbereiche';

export default function SanierungDetail() {
  const { slug } = useParams();
  const bereich = sanierungsbereiche.find(b => b.slug === slug);

  if (!bereich) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Bereich nicht gefunden</h1>
          <p className="text-xl text-gray-600 mb-8">
            Der gesuchte Sanierungsbereich existiert nicht.
          </p>
          <Link
            to="/sanierung"
            className="inline-flex items-center text-primary font-semibold hover:underline"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Zurück zur Übersicht
          </Link>
        </div>
      </div>
    );
  }

  const Icon = bereich.icon;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={bereich.image || `/images/${bereich.slug}.jpg`}
            alt={bereich.title}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-800/80"></div>
        </div>
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/sanierung"
            className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Zurück zu allen Sanierungsbereichen
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center justify-center w-16 h-16 bg-primary/20 rounded-xl">
              <Icon className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold">
              {bereich.title}
            </h1>
          </div>
          
          <p className="text-xl text-gray-300 max-w-3xl">
            {bereich.description}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Description */}
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Professionelle {bereich.title}
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              {bereich.longDescription || bereich.description}
            </p>
            <p className="text-gray-700 leading-relaxed">
              Mit über 15 Jahren Erfahrung in der {bereich.title.toLowerCase()} bieten wir Ihnen 
              umfassende Lösungen für Ihr Sanierungsprojekt. Unser Team aus qualifizierten 
              Fachkräften garantiert höchste Qualität und termingerechte Ausführung.
            </p>
          </div>
        </div>

        {/* Leistungen */}
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Unsere Leistungen
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bereich.features?.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </div>
            )) || [
              'Kostenlose Erstberatung und Begehung',
              'Detaillierte Planung und Kostenkalkulation',
              'Professionelle Ausführung durch Fachkräfte',
              'Termingerechte Umsetzung',
              'Garantie auf alle Arbeiten',
              'Nachhaltige und energieeffiziente Lösungen'
            ].map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ablauf */}
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            So läuft Ihr Projekt ab
          </h2>
          <div className="space-y-6">
            {[
              {
                step: '01',
                title: 'Erstberatung',
                description: 'Kostenlose Begehung vor Ort und Analyse Ihrer Bedürfnisse'
              },
              {
                step: '02',
                title: 'Planung & Angebot',
                description: 'Detaillierte Planung und transparente Kostenkalkulation'
              },
              {
                step: '03',
                title: 'Ausführung',
                description: 'Professionelle Umsetzung durch unser erfahrenes Team'
              },
              {
                step: '04',
                title: 'Abnahme',
                description: 'Gemeinsame Abnahme und Übergabe Ihres sanierten Objekts'
              }
            ].map((item, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground font-bold text-lg rounded-lg">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary rounded-2xl p-8 lg:p-12 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Interessiert an {bereich.title}?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Kontaktieren Sie uns für ein kostenloses und unverbindliches Beratungsgespräch
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/kontakt"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground font-bold rounded-lg hover:bg-accent/90 transition-all shadow-lg"
            >
              <Mail className="mr-2 h-5 w-5" />
              Anfrage senden
            </Link>
            <a
              href="tel:0445524455"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition-all shadow-lg"
            >
              <Phone className="mr-2 h-5 w-5" />
              044 552 44 55
            </a>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Weitere Sanierungsbereiche
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sanierungsbereiche
              .filter(b => b.slug !== slug)
              .slice(0, 3)
              .map(relatedBereich => {
                const RelatedIcon = relatedBereich.icon;
                return (
                  <Link
                    key={relatedBereich.id}
                    to={`/sanierung/${relatedBereich.slug}`}
                    className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow group"
                  >
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-colors">
                      <RelatedIcon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {relatedBereich.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relatedBereich.description}
                    </p>
                  </Link>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}

