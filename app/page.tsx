import Link from "next/link";
import Script from "next/script";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 py-8">
      <Script id="jsonld-home" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoDealer",
          name: "NextVibe Auto",
          url: "http://localhost:3001/",
          logo: "http://localhost:3001/vercel.svg",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lyon",
            addressCountry: "FR",
          },
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "contact@nextvibeauto.fr",
            telephone: "+33 1 23 45 67 89",
            areaServed: "FR",
          },
        })}
      </Script>
      <section className="text-center py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Trouvez votre voiture idéale avec <span className="text-blue-600">NextVibe Auto</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Vitrine automobile moderne : modèles, services et contact — le tout en un.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/contact" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
            Nous contacter
          </Link>
          <Link href="/services" className="bg-white text-blue-600 border border-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors">
            Voir les services
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600">🚗</div>
            <h3 className="text-xl font-bold mb-2">Modèles Sélectionnés</h3>
            <p className="text-gray-600">
              Une sélection de véhicules fiables et prêts à rouler.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600">🧰</div>
            <h3 className="text-xl font-bold mb-2">Services complets</h3>
            <p className="text-gray-600">
              Financement, entretien et garanties pour rouler sereinement.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600">📱</div>
            <h3 className="text-xl font-bold mb-2">Expérience fluide</h3>
            <p className="text-gray-600">
              Une vitrine rapide et responsive sur tous vos appareils.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
