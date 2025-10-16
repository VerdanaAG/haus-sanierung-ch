import { Award, Leaf, Wrench } from 'lucide-react';

export default function WarumVerdana() {
  const benefits = [
    {
      icon: Award,
      title: '15+ Jahre Erfahrung',
      description: 'Seit über 15 Jahren sind wir Ihr zuverlässiger Partner für Sanierung und Renovation in der Region Basel. Profitieren Sie von unserer Expertise und hunderten erfolgreich abgeschlossenen Projekten.'
    },
    {
      icon: Leaf,
      title: 'Nachhaltige Lösungen',
      description: 'Energieeffizienz und Nachhaltigkeit stehen im Zentrum unserer Arbeit. Wir setzen auf moderne Technologien wie Photovoltaik, Wärmepumpen und hochwertige Dämmung für langfristige Kosteneinsparungen.'
    },
    {
      icon: Wrench,
      title: 'Komplettservice',
      description: 'Von der ersten Beratung über die Planung bis zur finalen Ausführung - wir begleiten Sie durch alle Phasen Ihres Sanierungsprojekts. Alles aus einer Hand, koordiniert und termingerecht.'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Warum Verdana AG für Ihre Sanierung?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Als etabliertes Schweizer Bauunternehmen verbinden wir Tradition mit Innovation. 
            Ihre Zufriedenheit ist unser Antrieb.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="text-center p-8 rounded-xl bg-gray-50 hover:bg-primary/5 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-full mb-6">
                  <Icon className="h-10 w-10 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-gray-600">Abgeschlossene Projekte</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">15+</div>
            <div className="text-gray-600">Jahre Erfahrung</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-gray-600">Kundenzufriedenheit</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">24h</div>
            <div className="text-gray-600">Antwortzeit</div>
          </div>
        </div>
      </div>
    </section>
  );
}

