import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sanierungsart: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/xwprakga', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          sanierungsart: '',
          message: ''
        });
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Es gab einen Fehler beim Senden. Bitte versuchen Sie es erneut.');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/hero-background.jpg" 
          alt="Renovated Swiss House" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-800/80"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Professionelle <span className="text-primary">Haussanierung</span> in der Schweiz
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Von der Planung bis zur Ausführung - Ihr Partner für nachhaltige Sanierungslösungen. 
              Mit über 15 Jahren Erfahrung in der Region Basel.
            </p>
            
            {/* USPs */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-center lg:justify-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-3 flex-shrink-0" />
                <span className="text-lg">15+ Jahre Erfahrung in Sanierung & Renovation</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-3 flex-shrink-0" />
                <span className="text-lg">Nachhaltige & energieeffiziente Lösungen</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-3 flex-shrink-0" />
                <span className="text-lg">Komplettservice von A bis Z</span>
              </div>
            </div>

            {/* CTA for mobile/tablet */}
            <div className="lg:hidden">
              <a
                href="#kontaktformular"
                className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
              >
                Jetzt Anfrage senden
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div id="kontaktformular" className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Kostenlose Beratung anfragen
            </h2>
            <p className="text-gray-600 mb-6">
              Beschreiben Sie Ihr Sanierungsprojekt und wir melden uns innerhalb von 24 Stunden.
            </p>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-green-900 mb-2">Vielen Dank!</h3>
                <p className="text-green-700">Ihre Anfrage wurde erfolgreich versendet. Wir melden uns in Kürze bei Ihnen.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900"
                    placeholder="Ihr Name"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900"
                      placeholder="ihre@email.ch"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900"
                      placeholder="079 123 45 67"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sanierungsart" className="block text-sm font-medium text-gray-700 mb-1">
                    Art der Sanierung *
                  </label>
                  <select
                    id="sanierungsart"
                    name="sanierungsart"
                    required
                    value={formData.sanierungsart}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900"
                  >
                    <option value="">Bitte wählen...</option>
                    <option value="dach">Dachsanierung</option>
                    <option value="fassade">Fassadensanierung</option>
                    <option value="energie">Energetische Sanierung</option>
                    <option value="bad">Badsanierung</option>
                    <option value="kueche">Küchensanierung</option>
                    <option value="fenster">Fenster & Türen</option>
                    <option value="heizung">Heizungssanierung</option>
                    <option value="solar">Solartechnik</option>
                    <option value="komplett">Komplettsanierung</option>
                    <option value="sonstiges">Sonstiges</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Ihre Nachricht
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900"
                    placeholder="Beschreiben Sie Ihr Sanierungsprojekt..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center"
                >
                  Anfrage senden
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>

                <p className="text-xs text-gray-500 text-center">
                  * Pflichtfelder. Ihre Daten werden vertraulich behandelt.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

