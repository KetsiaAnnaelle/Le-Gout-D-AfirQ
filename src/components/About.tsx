import { Award, Heart, Users, Utensils } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Utensils,
      title: 'Cuisine Authentique',
      description: 'Des recettes traditionnelles transmises de génération en génération',
    },
    {
      icon: Heart,
      title: 'Ingrédients Frais',
      description: 'Produits locaux et importés de qualité supérieure',
    },
    {
      icon: Users,
      title: 'Ambiance Conviviale',
      description: 'Un cadre chaleureux pour partager des moments inoubliables',
    },
    {
      icon: Award,
      title: 'Excellence Culinaire',
      description: 'Des plats préparés avec passion par nos chefs expérimentés',
    },
  ];

  return (
    <section id="apropos" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            À Propos de Nous
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bienvenue au Goût D'AfriQ, votre destination pour une expérience culinaire africaine authentique
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Restaurant interior"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Notre Histoire
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Depuis notre ouverture, Le Goût D'AfriQ s'est engagé à offrir une expérience culinaire unique qui célèbre la richesse et la diversité de la cuisine africaine. Nous sommes fiers de servir des plats authentiques préparés avec des ingrédients de première qualité.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Notre restaurant est devenu un lieu de rassemblement pour ceux qui cherchent à découvrir ou redécouvrir les saveurs authentiques de l'Afrique. Chaque plat raconte une histoire, chaque repas est une célébration de notre héritage culinaire.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Nous croyons que la nourriture est plus qu'un simple repas - c'est une expérience qui rassemble les gens, crée des souvenirs et célèbre la culture.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <feature.icon className="h-12 w-12 text-orange-600 mb-4" />
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
