const Gallery = () => {
  const images = [
    {
      // url: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800',
      url: 'https://lh3.googleusercontent.com/p/AF1QipNpMy-8Wd0uoNuC_Wo8nlNEA_A-K_rkqM6G2W-m=w258-h336-p-k-no',
      title: 'Plat traditionnel',
    },
    {
      // url: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=800',
      url: 'https://lh3.googleusercontent.com/p/AF1QipPGrdbAWoYnOHjTfejV69pApZBlMRiBmAHL2_qY=w258-h336-p-k-no',
      title: 'Cuisine authentique',
    },
    {
      // url: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800',
      url: 'https://lh3.googleusercontent.com/p/AF1QipNQ3yCWecklEKN20hdC7Uxl4eZtn1obvpfDYGMb=w258-h336-p-k-no',
      title: 'Grillades savoureuses',
    },
    {
      // url: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=800',
      url: 'https://lh3.googleusercontent.com/p/AF1QipPcFcHLqT7AxLkkI4ayAmn_PhjYsxwz6ofUaRYu=w258-h336-p-k-no',
      title: 'Spécialités maison',
    },
    {
      // url: 'https://images.pexels.com/photos/1395319/pexels-photo-1395319.jpeg?auto=compress&cs=tinysrgb&w=800',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxpeSKzmMmnNhaQnizjFrYTYCGd3QbduN6Na1_NROdUeTUVX9FbBBvj0iJbGqeegZDCbPx7M3KRC9eywJf4A4o6COJCuEuS3pxV-2_1wmlEebXEVKdAXQHmMWDCcnTFklB3Ci8r=w258-h336-p-k-no',
      title: 'Poisson grillé',
    },
    {
      // url: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyMZ6eoXPfNrcMr_PkPOKZpexo_kRXL_T8hS0dIa-GQDbkNIfMt18ZguKZYNTI1i4ngS3jRo_K3fvYZPVZCRpofe35KgKDyjsBqC9plIoys7A2dqtDHrXY4ZLYpuRcdZUvJXQk=w258-h336-p-k-no',
      title: 'Délices africains',
    },
  ];

  return (
    <section id="galerie" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Galerie</h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez nos créations culinaires en images
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 h-80"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6">
                  <h3 className="text-white text-xl font-bold">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-orange-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Partagez votre expérience
          </h3>
          <p className="text-white text-lg mb-6">
            Suivez-nous sur les réseaux sociaux et partagez vos moments au Goût D'AfriQ
          </p>
          <div className="flex justify-center gap-4">
            <span className="text-white font-semibold">#LeGoûtDAfriQ</span>
            <span className="text-white font-semibold">#CuisineAfricaine</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
