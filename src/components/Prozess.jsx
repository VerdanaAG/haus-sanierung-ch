import { Send, Users, Hammer } from 'lucide-react';

export default function Prozess() {
  const steps = [
    {
      number: '01',
      icon: Send,
      title: 'Anfrage senden',
      description: 'Beschreiben Sie uns Ihr Sanierungsprojekt über unser Kontaktformular. Wir melden uns innerhalb von 24 Stunden bei Ihnen.'
    },
    {
      number: '02',
      icon: Users,
      title: 'Beratung & Planung',
      description: 'In einem persönlichen Gespräch analysieren wir Ihre Bedürfnisse und erstellen ein individuelles Sanierungskonzept mit transparenter Kostenkalkulation.'
    },
    {
      number: '03',
      icon: Hammer,
      title: 'Professionelle Umsetzung',
      description: 'Unser erfahrenes Team setzt Ihr Projekt termingerecht und in höchster Qualität um. Sie haben jederzeit einen festen Ansprechpartner.'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ihr Weg zur erfolgreichen Sanierung
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            In nur drei einfachen Schritten von der Idee zum fertigen Projekt
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection Lines (Desktop) */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-primary/30" style={{ width: '66%', left: '17%' }}></div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 h-full border border-white/10 hover:border-primary/50 transition-colors">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-8 bg-primary text-primary-foreground text-2xl font-bold px-4 py-1 rounded-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6 mt-4 mx-auto">
                    <Icon className="h-8 w-8 text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-4 text-center">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 text-center leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="#kontaktformular"
            className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
          >
            Jetzt starten
          </a>
        </div>
      </div>
    </section>
  );
}

