export default function VideMaisonSite() {
  const services = [
    {
      title: "Maison complète",
      description:
        "Vidage complet de maison après déménagement, succession ou vente immobilière.",
      icon: "🏠",
    },
    {
      title: "Appartement & cave",
      description:
        "Débarras rapide d’appartement, cave, grenier ou garage encombré.",
      icon: "📦",
    },
    {
      title: "Service après décès",
      description:
        "Intervention discrète et respectueuse pour les familles et proches.",
      icon: "🕊️",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Vide Maison Services</h1>

          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-gray-600">
              Services
            </a>
            <a href="#apropos" className="hover:text-gray-600">
              À propos
            </a>
            <a href="#contact" className="hover:text-gray-600">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white py-28 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm mb-4 text-gray-300">
              Service de débarras & vide maison
            </p>

            <h2 className="text-5xl font-extrabold leading-tight mb-6">
              Nous vidons vos maisons rapidement et proprement
            </h2>

            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Intervention après déménagement, succession, décès, vente ou départ
              en maison de repos. Nous prenons en charge le tri, l’évacuation et
              le nettoyage avec sérieux et discrétion.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/32472547323"
                target="_blank"
                rel="noreferrer"
                className="bg-green-500 text-white px-6 py-3 rounded-2xl font-semibold shadow hover:scale-105 transition"
              >
                WhatsApp
              </a>

              <a
                href="mailto:fcmiette@gmail.com"
                className="bg-blue-500 text-white px-6 py-3 rounded-2xl font-semibold shadow hover:scale-105 transition"
              >
                Envoyer un email
              </a>
              <a
                href="#contact"
                className="bg-white text-gray-900 px-6 py-3 rounded-2xl font-semibold shadow hover:scale-105 transition"
              >
                Demander un devis
              </a>

              <a
                href="#services"
                className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-gray-900 transition"
              >
                Nos services
              </a>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop"
              alt="Service vide maison"
              className="rounded-3xl shadow-2xl object-cover h-[450px] w-full"
            />
          </div>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold mb-4">Nos services</h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Nous intervenons partout dans la région pour vider rapidement tous
            types de biens immobiliers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-1 transition"
            >
              <div className="text-5xl mb-5">{service.icon}</div>
              <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="apropos" className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1400&auto=format&fit=crop"
              alt="Débarras maison"
              className="rounded-3xl shadow-xl h-[420px] w-full object-cover"
            />
          </div>

          <div>
            <h3 className="text-4xl font-bold mb-6">
              Un service humain et professionnel
            </h3>

            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              Nous accompagnons les particuliers dans des moments parfois
              difficiles avec discrétion, ponctualité et efficacité.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Que ce soit pour une maison, un appartement, une cave ou un
              grenier, nous proposons une solution rapide adaptée à vos besoins.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-100 rounded-2xl p-5 text-center">
                <p className="text-3xl font-bold">24h</p>
                <p className="text-gray-600">Réponse rapide</p>
              </div>

              <div className="bg-gray-100 rounded-2xl p-5 text-center">
                <p className="text-3xl font-bold">7j/7</p>
                <p className="text-gray-600">Disponibilité</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-3xl mx-auto px-6 py-24">
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          <h3 className="text-4xl font-bold mb-3">Contactez-nous</h3>

          <p className="text-gray-600 mb-8 text-lg">
            Demandez un devis gratuit pour le vidage de votre maison ou
            appartement.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <a
              href="https://wa.me/32472547323"
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 text-white rounded-2xl p-5 text-center font-semibold hover:opacity-90 transition"
            >
              📱 WhatsApp : 0472 54 73 23
            </a>

            <a
              href="mailto:fcmiette@gmail.com"
              className="bg-blue-500 text-white rounded-2xl p-5 text-center font-semibold hover:opacity-90 transition"
            >
              ✉️ fcmiette@gmail.com
            </a>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block mb-2 font-medium">Nom</label>
              <input
                type="text"
                placeholder="Votre nom"
                className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Téléphone</label>
              <input
                type="text"
                placeholder="Votre numéro"
                className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Message</label>
              <textarea
                rows="5"
                placeholder="Expliquez votre besoin"
                className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <button
              type="submit"
              className="bg-gray-900 text-white px-6 py-3 rounded-2xl hover:opacity-90 transition font-semibold w-full"
            >
              Recevoir un devis gratuit
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-8 text-center text-sm">
        © 2026 Vide Maison Services — Tous droits réservés.
      </footer>
    </div>
  );
}
