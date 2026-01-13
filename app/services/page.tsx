export default function Services() {
  const services = [
    {
      title: "Vente de véhicules",
      description: "Sélection de voitures neuves et d'occasion contrôlées et garanties.",
      price: "À partir de 5 990€"
    },
    {
      title: "Financement & Assurance",
      description: "Solutions de financement adaptées et contrats d'assurance avantageux.",
      price: "Sur devis"
    },
    {
      title: "Entretien & Révision",
      description: "Entretien régulier, révision complète et diagnostic multi-points.",
      price: "Forfait révision"
    },
    {
      title: "Carrosserie & Dépannage",
      description: "Réparations carrosserie, peinture et assistance dépannage.",
      price: "Sur devis"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">Nos Services Automobile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h2>
            <p className="text-gray-600 mb-6">{service.description}</p>
            <p className="text-blue-600 font-semibold">{service.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
