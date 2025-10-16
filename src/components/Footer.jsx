import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">haus-sanierung.ch</h3>
            <p className="text-sm text-gray-300 mb-4">
              Ihr Partner für professionelle Haussanierung in der Schweiz. 
              Ein Service von <a href="https://www.verdana-ag.ch" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Verdana AG</a>.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com/company/verdana-ag" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Schnellzugriff</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-300 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/sanierung" className="text-gray-300 hover:text-primary transition-colors">Sanierungsbereiche</Link></li>
              <li><Link to="/ratgeber" className="text-gray-300 hover:text-primary transition-colors">Ratgeber</Link></li>
              <li><Link to="/ueber-uns" className="text-gray-300 hover:text-primary transition-colors">Über uns</Link></li>
              <li><Link to="/kontakt" className="text-gray-300 hover:text-primary transition-colors">Kontakt</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Unsere Leistungen</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/sanierung/dach" className="text-gray-300 hover:text-primary transition-colors">Dachsanierung</Link></li>
              <li><Link to="/sanierung/fassade" className="text-gray-300 hover:text-primary transition-colors">Fassadensanierung</Link></li>
              <li><Link to="/sanierung/energie" className="text-gray-300 hover:text-primary transition-colors">Energetische Sanierung</Link></li>
              <li><Link to="/sanierung/solar" className="text-gray-300 hover:text-primary transition-colors">Solartechnik</Link></li>
              <li><a href="https://www.verdana-ag.ch" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">Alle Leistungen →</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0 text-primary" />
                <span className="text-gray-300">
                  Verdana AG<br />
                  Solothurnerstrasse 37<br />
                  4053 Basel
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                <a href="tel:0445524455" className="text-gray-300 hover:text-primary transition-colors">
                  044 552 44 55
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                <a href="mailto:info@verdana-ag.ch" className="text-gray-300 hover:text-primary transition-colors">
                  info@verdana-ag.ch
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} haus-sanierung.ch | Ein Service von <a href="https://www.verdana-ag.ch" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Verdana AG</a></p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/impressum" className="hover:text-primary transition-colors">Impressum</Link>
            <Link to="/datenschutz" className="hover:text-primary transition-colors">Datenschutz</Link>
            <Link to="/agb" className="hover:text-primary transition-colors">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

