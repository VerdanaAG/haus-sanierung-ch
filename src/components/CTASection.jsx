import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-16 bg-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Bereit für Ihre Sanierung?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Kontaktieren Sie uns für ein kostenloses und unverbindliches Beratungsgespräch. 
            Wir freuen uns darauf, Ihr Projekt gemeinsam mit Ihnen zu realisieren.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/kontakt"
              className="inline-flex items-center px-8 py-4 bg-accent text-accent-foreground font-bold text-lg rounded-lg hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl"
            >
              Jetzt Anfrage senden
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>

            <a
              href="tel:0445524455"
              className="inline-flex items-center px-8 py-4 bg-white/10 text-primary-foreground font-bold text-lg rounded-lg hover:bg-white/20 transition-all border-2 border-white/30"
            >
              <Phone className="mr-2 h-5 w-5" />
              044 552 44 55
            </a>
          </div>

          <p className="mt-6 text-primary-foreground/80">
            Oder schreiben Sie uns an{' '}
            <a href="mailto:info@verdana-ag.ch" className="underline hover:text-white transition-colors">
              info@verdana-ag.ch
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

