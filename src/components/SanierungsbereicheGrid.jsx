import { Link } from 'react-router-dom';
import { Home, Building2, Zap, Droplet, UtensilsCrossed, DoorOpen, Flame, Sun } from 'lucide-react';
import { sanierungsbereiche } from '../data/sanierungsbereiche';

const iconMap = {
  Home,
  Building2,
  Zap,
  Droplet,
  UtensilsCrossed,
  DoorOpen,
  Flame,
  Sun
};

export default function SanierungsbereicheGrid() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Unsere Sanierungsleistungen
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Von der Dachsanierung bis zur energetischen Gebäudehülle - wir bieten umfassende Lösungen für Ihr Sanierungsprojekt.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sanierungsbereiche.map((bereich) => {
            const Icon = iconMap[bereich.icon];
            return (
              <Link
                key={bereich.id}
                to={bereich.link}
                className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-primary"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {bereich.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {bereich.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/sanierung"
            className="inline-flex items-center px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
          >
            Alle Leistungen ansehen
          </Link>
        </div>
      </div>
    </section>
  );
}

