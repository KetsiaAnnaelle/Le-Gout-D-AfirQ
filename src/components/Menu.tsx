import { useState } from 'react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('plats');

  const categories = [
    { id: 'plats', label: 'Plats Principaux' },
    { id: 'grillades', label: 'Grillades' },
    { id: 'accompagnements', label: 'Accompagnements' },
    { id: 'boissons', label: 'Boissons' },
  ];

  const menuItems = {
    plats: [
      {
        name: 'Ndolé',
        description: 'Plat traditionnel camerounais aux feuilles de ndolé, arachides et viande',
        price: '3500 FCFA',
        image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Eru',
        description: 'Légumes eru accompagnés de viande de bœuf et poisson fumé',
        price: '3000 FCFA',
        image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Koki',
        description: 'Gâteau de haricots cuit à la vapeur dans des feuilles de bananier',
        price: '2500 FCFA',
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Sauce Gombo',
        description: 'Sauce gombo avec du poisson frais et viande de bœuf',
        price: '3200 FCFA',
        image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Poulet DG',
        description: 'Poulet Directeur Général aux légumes et plantain',
        price: '4500 FCFA',
        image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Poisson Braisé',
        description: 'Poisson frais mariné et grillé au charbon de bois',
        price: '4000 FCFA',
        image: 'https://images.pexels.com/photos/1395319/pexels-photo-1395319.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
    ],
    grillades: [
      {
        name: 'Brochettes de Bœuf',
        description: 'Brochettes de bœuf marinées aux épices africaines',
        price: '2000 FCFA',
        image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Poulet Braisé',
        description: 'Poulet entier mariné et grillé au charbon',
        price: '3500 FCFA',
        image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Côtelettes d\'Agneau',
        description: 'Côtelettes d\'agneau grillées avec sauce spéciale',
        price: '5000 FCFA',
        image: 'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Porc Grillé',
        description: 'Morceaux de porc marinés et grillés à la perfection',
        price: '3000 FCFA',
        image: 'https://images.pexels.com/photos/323682/pexels-photo-323682.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
    ],
    accompagnements: [
      {
        name: 'Plantain Frit',
        description: 'Tranches de plantain dorées et croustillantes',
        price: '1000 FCFA',
        image: 'https://images.pexels.com/photos/5966633/pexels-photo-5966633.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Miondo',
        description: 'Bâton de manioc fermenté cuit à la vapeur',
        price: '800 FCFA',
        image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Riz Sauté',
        description: 'Riz sauté aux légumes frais',
        price: '1500 FCFA',
        image: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Attiéké',
        description: 'Semoule de manioc ivoirienne',
        price: '1200 FCFA',
        image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
    ],
    boissons: [
      {
        name: 'Jus de Bissap',
        description: 'Boisson rafraîchissante à base de fleurs d\'hibiscus',
        price: '800 FCFA',
        image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Jus de Gingembre',
        description: 'Jus de gingembre frais épicé et revigorant',
        price: '800 FCFA',
        image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Jus de Fruits Frais',
        description: 'Mangue, ananas, papaye ou orange',
        price: '1000 FCFA',
        image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        name: 'Eau Minérale',
        description: 'Eau minérale naturelle',
        price: '500 FCFA',
        image: 'https://images.pexels.com/photos/327090/pexels-photo-327090.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
    ],
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Notre Menu</h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre sélection de plats authentiques préparés avec amour
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-orange-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                  <span className="text-orange-600 font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
