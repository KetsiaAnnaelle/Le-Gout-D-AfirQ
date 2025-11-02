import { ChefHat, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <ChefHat className="h-8 w-8 text-orange-600" />
              <span className="text-2xl font-bold">Le Goût D'AfriQ</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Votre destination pour une expérience culinaire africaine authentique. Savourez la
              tradition, célébrez la culture, vivez l'excellence.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-800 hover:bg-orange-600 p-3 rounded-full transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-orange-600 p-3 rounded-full transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-orange-600 p-3 rounded-full transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <a href="#accueil" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#apropos" className="text-gray-400 hover:text-orange-600 transition-colors">
                  À Propos
                </a>
              </li>
              <li>
                <a href="#menu" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#galerie" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Galerie
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Douala, Cameroun</li>
              <li>Quartier Bonamoussadi</li>
              <li>+237 XXX XXX XXX</li>
              <li>contact@legoutdafriq.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Le Goût D'AfriQ. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
