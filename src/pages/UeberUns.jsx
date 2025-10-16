import { Link } from 'react-router-dom';
import { Award, Users, Leaf, ArrowRight } from 'lucide-react';

export default function UeberUns() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Über Verdana AG
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Seit über 15 Jahren Ihr verlässlicher Partner für nachhaltige Baulösungen in der Schweiz
          </p>
        </div>
      </div>

      {/* Company Story */}
      <div className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Unsere Geschichte
              </h2>
              <div className="prose prose-lg text-gray-600">
                <p className="mb-4">
                  Die Verdana AG wurde mit der Vision gegründet, nachhaltige und energieeffiziente Baulösungen in der Region Basel anzubieten. Was als kleines Handwerksunternehmen begann, hat sich zu einem etablierten Partner für Haussanierungen entwickelt.
                </p>
                <p className="mb-4">
                  Heute beschäftigen wir über 15 Mitarbeiter und haben mehr als 500 Projekte erfolgreich abgeschlossen. Unser Fokus liegt auf der Kombination von traditionellem Handwerk mit modernen, nachhaltigen Technologien.
                </p>
                <p>
                  Mit <strong>haus-sanierung.ch</strong> möchten wir unser Wissen teilen und Hausbesitzern bei der Planung und Umsetzung ihrer Sanierungsprojekte helfen.
                </p>
              </div>
            </div>
            <div className="rounded-2xl h-96 overflow-hidden shadow-xl">
              <img 
                src="/images/team-verdana.jpg" 
                alt="Verdana AG Team" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Unsere Werte
            </h2>
            <p className="text-xl text-gray-600">
              Diese Prinzipien leiten uns bei jedem Projekt
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                <Award className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Qualität</h3>
              <p className="text-gray-600">
                Wir setzen auf hochwertige Materialien und erstklassige Handwerkskunst. Ihre Zufriedenheit ist unser Maßstab.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                <Leaf className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Nachhaltigkeit</h3>
              <p className="text-gray-600">
                Energieeffizienz und Umweltschutz sind zentrale Aspekte unserer Arbeit. Wir denken an morgen.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Partnerschaft</h3>
              <p className="text-gray-600">
                Wir begleiten Sie von der ersten Idee bis zur Schlüsselübergabe. Transparenz und Vertrauen sind uns wichtig.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Unser Team
            </h2>
            <p className="text-xl text-gray-600">
              Erfahrene Fachleute für Ihr Sanierungsprojekt
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-gray-600">Mitarbeiter</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600">Projekte</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-gray-600">Jahre Erfahrung</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-gray-600">Zufriedenheit</div>
            </div>
          </div>
        </div>
      </div>

      {/* Leistungen */}
      <div className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Unsere Leistungen
            </h2>
            <p className="text-xl text-gray-600">
              Alles aus einer Hand
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Dachsanierung',
              'Fassadensanierung',
              'Energetische Sanierung',
              'Photovoltaik',
              'Heizungsmodernisierung',
              'Fenster & Türen',
              'Badsanierung',
              'Küchensanierung'
            ].map((leistung, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-2xl mb-2">✓</div>
                <div className="font-semibold text-gray-900">{leistung}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/sanierung"
              className="inline-flex items-center px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
            >
              Alle Leistungen ansehen
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Lernen Sie uns kennen
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Vereinbaren Sie ein kostenloses Beratungsgespräch und überzeugen Sie sich von unserer Kompetenz.
          </p>
          <Link
            to="/kontakt"
            className="inline-flex items-center px-8 py-4 bg-accent text-accent-foreground font-bold text-lg rounded-lg hover:bg-accent/90 transition-all shadow-lg"
          >
            Jetzt Kontakt aufnehmen
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

