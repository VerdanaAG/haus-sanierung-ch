import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Komplettsanierung Einfamilienhaus',
    location: 'Basel-Stadt',
    description: 'Vollständige Sanierung eines Einfamilienhauses aus den 1970er Jahren mit neuer Fassade, Dach, Fenstern und energetischer Optimierung.',
    image: '/images/projekt-komplettsanierung.jpg',
    category: 'Komplettsanierung'
  },
  {
    id: 2,
    title: 'Altbausanierung mit Charme',
    location: 'Basel-Landschaft',
    description: 'Behutsame Renovation eines historischen Gebäudes unter Erhalt der ursprünglichen Architektur mit modernen energetischen Standards.',
    image: '/images/projekt-altbau.jpg',
    category: 'Altbausanierung'
  },
  {
    id: 3,
    title: 'Energetische Modernisierung',
    location: 'Aargau',
    description: 'Umfassende energetische Sanierung mit neuer Dämmung, Wärmepumpe und Photovoltaikanlage für maximale Energieeffizienz.',
    image: '/images/energetische-sanierung.jpg',
    category: 'Energiesanierung'
  }
];

export default function ProjectShowcase() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Referenzprojekte
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Entdecken Sie eine Auswahl unserer erfolgreich abgeschlossenen Sanierungsprojekte in der Region Basel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-primary font-semibold mb-3">
                  📍 {project.location}
                </p>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/kontakt"
            className="inline-flex items-center px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
          >
            Ihr Projekt besprechen
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

