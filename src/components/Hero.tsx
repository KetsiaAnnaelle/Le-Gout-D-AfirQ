import { MapPin, Phone, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <section id="accueil" className="relative h-screen flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mt-10 animate-fade-in">
          Le Goût D'AfriQ
        </h1>
        <p className="text-xl md:text-2xl text-orange-400 mb-8 font-medium">
          Savourez l'authenticité de la cuisine africaine
        </p>
        <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
          Découvrez une expérience culinaire unique où tradition et saveurs se rencontrent
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Voir le Menu
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105"
          >
            Réserver une Table
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20">
            <MapPin className="h-8 w-8 text-orange-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Adresse</h3>
            <p className="text-gray-300 text-sm">Kotto immeuble - Douala, Cameroun</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20">
            <Phone className="h-8 w-8 text-orange-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Téléphone</h3>
            <p className="text-gray-300 text-sm">+237 652658219 </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20">
            <Clock className="h-8 w-8 text-orange-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Horaires</h3>
            <p className="text-gray-300 text-sm">Lun - Dim: 11h - 23h</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
