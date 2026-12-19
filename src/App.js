import React, { useState, useEffect } from 'react';
import {
  FaWpforms,
  FaPenFancy,
  FaPaperPlane,
  FaCheckCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaBalanceScale,
  FaIdCard,
  FaShieldAlt,
  FaGavel,
  FaMask,
  FaBed,
  FaPumpSoap,
  FaTshirt,
  FaBoxOpen,
  FaHandsWash,
  FaGloves
} from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Aos from 'aos';
import 'aos/dist/aos.css';

/*
 * This component renders a marketing page for Apa CareBox.  It has been
 * completely re‑worked to reflect the client’s latest requirements.  In
 * particular, the hero section now focuses on monthly care products
 * instead of general nursing, the services section has been repurposed to
 * showcase high‑quality care aids, additional product boxes have been
 * introduced, and the ordering steps have been expanded.  Contact
 * details and footer information have also been updated per the
 * specifications.
 */
const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showImpressum, setShowImpressum] = useState(false);
  const [showDatenschutz, setShowDatenschutz] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Images used in the slider.  These can be swapped out with
  // product‑specific photos as desired.  For now they remain the
  // originals from the previous design.
  const sliderImages = [
    'https://example.invalid',
    'https://example.invalid',
    'https://example.invalid',
    'https://example.invalid'
  ];

  useEffect(() => {
    Aos.init({
      duration: 1250,
      once: true
    });
  }, []);

  // Automatically cycle through the slider images every 5 seconds.
  useEffect(() => {
    const t = setInterval(
      () => setCurrentSlide((p) => (p + 1) % sliderImages.length),
      5000
    );
    return () => clearInterval(t);
  }, [sliderImages.length]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Helper function to close modal windows.
  const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>
          </div>
          <div className="p-6 text-gray-700 leading-relaxed">{children}</div>
          <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 rounded-b-2xl">
            <button
              onClick={onClose}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
            >
              Schließen
            </button>
          </div>
        </div>
      </div>
    );
  };

  /*
   * Definition of the boxes under "Unsere Produkte".  There are two
   * high‑level feature cards followed by five product cards.  Each entry
   * contains a title, description and icon component.  The icon
   * components come from react‑icons/fa.
   */
  const featureCards = [
    {
      title: 'Unsere Qualitätsgarantie',
      desc: [
        'Geprüfte & zertifizierte Produkte',
        'Monatlich automatisch geliefert',
        'Kein Aufwand, keine Kosten',
        'Persönlicher Service mit Herz'
      ],
      Icon: () => (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          className="text-blue-600"
        >
          <path
            strokeWidth="2"
            d="M12 2l3 7h7l-5.5 4 2 7-6.5-4.5L5.5 20l2-7L2 9h7z"
          />
        </svg>
      )
    },
    {
      title: 'Kostenfreie Beratung',
      desc: [
        'Wir helfen Ihnen persönlich bei der Zusammenstellung Ihrer Pflegehilfsmittel',
        'Auf Wunsch übernehmen wir die komplette Antragsstellung bei Ihrer Pflegekasse'
      ],
      Icon: () => (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          className="text-blue-600"
        >
          <path
            strokeWidth="2"
            d="M21 15a4 4 0 0 1-4 4H7l-4 4V6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"
          />
        </svg>
      )
    }
  ];

  const productCards = [
    {
      title: 'Einmalhandschuhe',
      desc:
        'Schützen zuverlässig vor Keimen und sorgen für hygienische Pflege. Erhältlich in verschiedenen Größen und Materialien – latexfrei und hautfreundlich.',
      Icon: () => <FaHandsWash className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Desinfektionsmittel',
      desc:
        'Für Hände und Flächen – schützt effektiv vor Bakterien und Viren. Ideal für den täglichen Gebrauch im Pflegealltag.',
      Icon: () => <FaPumpSoap className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Bettschutzeinlagen',
      desc:
        'Sorgen für Sauberkeit und Komfort. Einmal- oder Mehrwegvarianten für sicheren Schutz bei Inkontinenz.',
      Icon: () => <FaBed className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Mundschutz / Masken',
      desc:
        'Hoher Tragekomfort und zuverlässiger Schutz. Optimal für Pflegende und Pflegebedürftige.',
      Icon: () => <FaMask className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Schutzschürzen',
      desc:
        'Schützen Kleidung vor Verschmutzungen bei der Pflege und bieten hygienische Sicherheit.',
      Icon: () => <FaTshirt className="text-blue-600 text-[30px]" />
    }
  ];

  /*
   * Definition of the six steps required to obtain the care products.  Each
   * entry contains a title, a description and an icon.  The numbering is
   * derived from the array index when rendering.
   */
  const steps = [
    {
      title: 'Anrufen, Termin machen',
      desc: 'Rufen Sie uns an, um einen Beratungstermin zu vereinbaren und Ihre Fragen zu klären.',
      Icon: () => <FaPhoneAlt className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Formular ausfüllen',
      desc: 'Füllen Sie unser einfaches Antragsformular mit Ihren Informationen vor Ort aus.',
      Icon: () => <FaWpforms className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Unterschreiben',
      desc: 'Unterschreiben Sie digital oder per Post – ganz wie Sie möchten.',
      Icon: () => <FaPenFancy className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Absenden',
      desc: 'Senden Sie den Antrag an uns – wir kümmern uns um den Rest.',
      Icon: () => <FaPaperPlane className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Genehmigung',
      desc: 'Sie erhalten die Bestätigung und wir starten gemeinsam.',
      Icon: () => <FaCheckCircle className="text-blue-600 text-[30px]" />
    },
    {
      title: 'Lieferung kostenlos',
      desc: 'Wir liefern Ihre Pflegehilfsmittel kostenlos zu Ihnen nach Hause.',
      Icon: () => <FaBoxOpen className="text-blue-600 text-[30px]" />
    }
  ];

  const navWrapper = scrolled
    ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
    : 'bg-transparent';

  return (
    <div className="min-h-screen bg-background font-poppins overflow-x-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navWrapper}`}
      >
        <div className="container mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold hero-text text-primary">
              Apa CareBox
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#hero"
                className="text-black hover:text-primary font-medium transition-colors"
              >
                Home
              </a>
              <a
                href="#services"
                className="text-black hover:text-primary font-medium transition-colors"
              >
                Produkte
              </a>
              <a
                href="#slider"
                className="text-black hover:text-primary font-medium transition-colors"
              >
                Galerie
              </a>
              <a
                href="#application"
                className="text-black hover:text-primary font-medium transition-colors"
              >
                Anleitung
              </a>
              <a
                href="#contact"
                className="text-black hover:text-primary font-medium transition-colors"
              >
                Kontakt
              </a>
            </div>
            <div className="hidden md:block">
              <a
                href="#contact"
                className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-md"
              >
                Kontakt aufnehmen
              </a>
            </div>
            <button className="md:hidden text-gray-800">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative text-white min-h-screen flex items-center px-4 pt-24 md:pt-28 pb-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/home/oai/share/7328e2b9-f238-4503-9247-6b70722b7b99.png')`
          }}
        >
          <div className="absolute inset-0 bg-white/80"></div>
        </div>
        <div className="container relative mx-auto max-w-6xl text-center z-10">
          <div
            data-aos="fade-down"
            data-aos-delay="200"
            className="inline-block bg-white text-primary rounded-2xl px-6 py-3 mb-6 shadow-lg"
          >
            <span className="text-4xl md:text-5xl font-extrabold">Apa CareBox</span>
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="300"
            className="text-5xl md:text-6xl font-extrabold text-black mb-6 leading-tight"
          >
            Ihre Pflegehilfsmittel mit Qualität
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="text-xl md:text-2xl max-w-3xl mx-auto text-black opacity-95 mb-4"
          >
            Wir versorgen Sie monatlich mit hochwertigen Pflegehilfsmitteln im Wert
            von 42 € – komplett kostenfrei für Sie.
          </p>
          <p
            data-aos="fade-up"
            data-aos-delay="450"
            className="text-lg md:text-xl max-w-2xl mx-auto text-black opacity-90 mb-10 italic"
          >
            Unsere Mission: Pflege einfacher gestalten.
          </p>
          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a
              href="#contact"
              className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition shadow-lg"
            >
              Jetzt Kontakt aufnehmen →
            </a>
            <a
              href="#services"
              className="border-2 border-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition"
            >
              Mehr erfahren
            </a>
          </div>
        </div>
      </section>

      {/* Products Section (formerly services) */}
      <section id="services" className="py-24 px-4 bg-white overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <h2
            data-aos="fade-up"
            className="text-5xl font-extrabold text-center mb-4 text-gray-900"
          >
            Unsere Produkte
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-[18px] text-gray-600 text-center mb-14 max-w-3xl mx-auto leading-8"
          >
            Wir bieten Ihnen hochwertige Pflegehilfsmittel im Wert von 42 € monatlich, die vollständig von Ihrer
            Pflegekasse übernommen werden. Unsere Produkte unterstützen Sie im Pflegealltag zuverlässig, sicher und
            komfortabel. Natürlich mit kostenfreier Beratung und Lieferung direkt zu Ihnen nach Hause.
          </p>
          {/* Feature cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {featureCards.map(({ title, desc, Icon }, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={200 + i * 100}
                className="rounded-2xl bg-gradient-to-br from-[#F5F9FF] to-white border border-blue-100 shadow-[0_6px_24px_rgba(24,119,242,0.08)] hover:shadow-[0_10px_28px_rgba(24,119,242,0.12)] transition-shadow duration-300"
              >
                <div className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-white ring-1 ring-blue-100 flex items-center justify-center">
                        <Icon />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-[22px] font-semibold text-gray-900 mb-2">
                        {title}
                      </h3>
                      {Array.isArray(desc) ? (
                        <ul className="text-gray-600 leading-7 list-disc pl-5 space-y-1">
                          {desc.map((line, idx) => (
                            <li key={idx}>{line}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-gray-600 leading-7">{desc}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Product overview */}
          <div className="mt-14">
            <h3 className="text-3xl font-semibold text-center mb-8 text-gray-900" data-aos="fade-up">
              Unsere Produkte im Überblick
            </h3>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {productCards.map(({ title, desc, Icon }, i) => (
                <div
                  key={i}
                  data-aos="fade-up"
                  data-aos-delay={200 + i * 100}
                  className="rounded-2xl bg-gradient-to-br from-[#F5F9FF] to-white border border-blue-100 shadow-[0_6px_24px_rgba(24,119,242,0.08)] hover:shadow-[0_10px_28px_rgba(24,119,242,0.12)] transition-shadow duration-300 p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-white ring-1 ring-blue-100 flex items-center justify-center">
                        <Icon />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-[20px] font-semibold text-gray-900 mb-2">{title}</h4>
                      <p className="text-gray-600 leading-7 text-sm">{desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Slider section moved before the steps; header and subtitle removed */}
      <section id="slider" className="py-24 px-4 bg-gray-50 overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          {/* Only the carousel remains; heading removed as per instructions */}
          <div data-aos="zoom-in" data-aos-delay="200">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{
                clickable: true,
                renderBullet: (index, className) => {
                  // Use simple dots for pagination
                  return `<span class="${className} w-3 h-3 bg-blue-600 rounded-full inline-block"></span>`;
                }
              }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              {sliderImages.map((img, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={img}
                    alt={`Produkt Bild ${i}`}
                    className="w-full h-[460px] object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://example.invalid';
                    }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Steps section (So einfach geht's) */}
      <section id="application" className="py-24 px-4 bg-gradient-to-b from-[#F6FAFF] to-[#F2F7FF] overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <h2
            data-aos="fade-up"
            className="text-5xl font-extrabold text-center mb-3 text-gray-900"
          >
            So einfach geht's
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-[18px] text-gray-600 text-center mb-16 max-w-3xl mx-auto leading-8"
          >
            In nur sechs einfachen Schritten zu Ihren Pflegehilfsmitteln.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(({ title, desc, Icon }, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={200 + i * 100}
                className="relative group rounded-2xl bg-white border border-blue-100 shadow-[0_10px_24px_rgba(2,36,118,0.08)] hover:shadow-[0_16px_34px_rgba(2,36,118,0.14)] transition-all duration-300"
              >
                <div className="absolute -top-3 -right-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shadow-lg">
                      {(i + 1).toString().padStart(2, '0')}
                    </div>
                    <span className="absolute inset-0 rounded-full ring-4 ring-blue-200/60 -z-10" />
                  </div>
                </div>
                <div className="p-8 flex flex-col items-center text-center min-h-[270px]">
                  <div className="mb-5">
                    <div className="w-14 h-14 rounded-xl bg-white ring-1 ring-blue-100 flex items-center justify-center">
                      <Icon />
                    </div>
                  </div>
                  <h3 className="text-[20px] font-semibold text-gray-900 mb-3">
                    {title}
                  </h3>
                  <p className="text-gray-600 leading-7 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div
            data-aos="fade-up"
            data-aos-delay="600"
            className="mt-14 flex justify-center"
          >
            <a
              href="#contact"
              className="bg-primary text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition shadow-[0_10px_24px_rgba(24,119,242,0.28)]"
            >
              Jetzt starten
            </a>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section id="contact" className="py-24 px-4 bg-[#F6FAFF]">
        <div className="container mx-auto max-w-6xl">
          {/* Title + subtitle */}
          <div className="text-center mb-12">
            <h2 className="text-5xl font-extrabold text-gray-900">
              Kontaktieren Sie uns
            </h2>
            <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
              Wir sind für Sie da. Nehmen Sie Kontakt auf und lassen Sie uns gemeinsam die besten Produkte finden.
            </p>
          </div>
          {/* Two columns */}
          <div className="grid md:grid-cols-2 gap-10">
            {/* LEFT: Contact information */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Kontaktinformationen
              </h3>
              <p className="text-gray-600 mb-6">
                Kontaktieren Sie uns telefonisch, per E-Mail oder besuchen Sie uns persönlich. Wir freuen uns auf Ihre Nachricht!
              </p>
              {/* Cards */}
              <div className="space-y-5">
                {/* Phone */}
                <div className="bg-white rounded-xl border border-blue-100 shadow-[0_10px_24px_rgba(2,36,118,0.08)] p-5 flex items-center gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-[#EEF4FF] flex items-center justify-center text-blue-600">
                    <FaPhoneAlt className="text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Telefon</div>
                    <div className="text-gray-600">02043 92 95 26</div>
                  </div>
                </div>
                {/* Email */}
                <div className="bg-white rounded-xl border border-blue-100 shadow-[0_10px_24px_rgba(2,36,118,0.08)] p-5 flex items-center gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-[#EEF4FF] flex items-center justify-center text-blue-600">
                    <FaEnvelope className="text-xl" />
                  </div>
                    <div>
                      <div className="font-semibold text-gray-900">E-Mail</div>
                      <div className="text-gray-600">portfolio@example.invalid</div>
                    </div>
                </div>
                {/* Address */}
                <div className="bg-white rounded-xl border border-blue-100 shadow-[0_10px_24px_rgba(2,36,118,0.08)] p-5 flex items-center gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-[#EEF4FF] flex items-center justify-center text-blue-600">
                    <FaMapMarkerAlt className="text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Adresse</div>
                    <div className="text-gray-600">Sandstr. 13, 45964 Gladbeck</div>
                  </div>
                </div>
              </div>
            </div>
            {/* RIGHT: Form card */}
            <div className="bg-white rounded-2xl border border-blue-100 shadow-[0_20px_40px_rgba(2,36,118,0.10)] p-6 md:p-8">
              <form className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Ihr vollständiger Name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    E-Mail *
                  </label>
                  <input
                    type="email"
                    placeholder="portfolio@example.invalid"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                {/* Phone (optional) */}
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Telefon (optional)
                  </label>
                  <input
                    type="tel"
                    placeholder="02043 92 95 26"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Nachricht *
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Wie können wir Ihnen helfen?"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-primary text-white rounded-lg py-4 font-semibold flex items-center justify-center gap-3 hover:bg-blue-600 transition shadow-[0_12px_26px_rgba(24,119,242,0.28)]"
                >
                  <FaPaperPlane className="text-lg" /> Nachricht absenden
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-[#0F172A] text-white overflow-hidden">
        <div className="h-[4px] bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500" />
        <div className="px-4">
          <div className="container mx-auto max-w-6xl py-14 grid gap-10 md:grid-cols-4">
            <div data-aos="fade-up" data-aos-delay="100">
              <div className="text-2xl font-extrabold tracking-tight">
                Apa CareBox
              </div>
              <p className="text-slate-300 mt-3 leading-relaxed">
                Pflegeprodukte mit Qualität – individuell beraten von unserem erfahrenen Team.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <a
                  className="inline-flex w-10 h-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 transition"
                  href="#"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="text-white" />
                </a>
                <a
                  className="inline-flex w-10 h-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 transition"
                  href="#"
                  aria-label="Instagram"
                >
                  <FaInstagram className="text-white" />
                </a>
                <a
                  className="inline-flex w-10 h-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 transition"
                  href="#"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="text-white" />
                </a>
              </div>
            </div>
            <div data-aos="fade-up" data-aos-delay="200">
              <h4 className="text-white font-semibold mb-4">Schnellzugriff</h4>
              <ul className="space-y-3 text-slate-300">
                <li>
                  <a href="#hero" className="hover:text-white transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition">
                    Produkte
                  </a>
                </li>
                <li>
                  <a href="#application" className="hover:text-white transition">
                    Anleitung
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition">
                    Kontakt
                  </a>
                </li>
              </ul>
            </div>
            <div data-aos="fade-up" data-aos-delay="300">
              <h4 className="text-white font-semibold mb-4">Rechtliches</h4>
              <ul className="space-y-3 text-slate-300">
                <li>
                  <button
                    onClick={() => setShowImpressum(true)}
                    className="hover:text-white transition inline-flex items-center gap-2"
                  >
                    <FaBalanceScale className="opacity-80" /> Impressum
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowDatenschutz(true)}
                    className="hover:text-white transition inline-flex items-center gap-2"
                  >
                    <FaShieldAlt className="opacity-80" /> Datenschutz
                  </button>
                </li>
              </ul>
            </div>
            <div data-aos="fade-up" data-aos-delay="400">
              <h4 className="text-white font-semibold mb-4">Kontakt</h4>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-3">
                  <FaPhoneAlt className="text-blue-400" /> 02043 92 95 26
                </li>
                <li className="flex items-center gap-3">
                  <FaEnvelope className="text-blue-400" /> portfolio@example.invalid
                </li>
                <li className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-blue-400" /> Sandstr. 13, 45964 Gladbeck
                </li>
              </ul>
              <a
                href="#contact"
                className="mt-6 inline-block bg-blue-600 hover:bg-blue-500 transition text-white font-semibold px-5 py-3 rounded-lg shadow-lg"
              >
                Kontakt aufnehmen
              </a>
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className="container mx-auto max-w-6xl py-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-slate-400 text-sm">
                © {new Date().getFullYear()} Apa CareBox. Alle Rechte vorbehalten.
              </p>
            </div>
          </div>
        </div>
      </footer>
      {/* Impressum modal */}
      <Modal
        isOpen={showImpressum}
        onClose={() => setShowImpressum(false)}
        title="Impressum"
      >
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 p-5">
            <h5 className="font-semibold text-gray-900 flex items-center gap-2 mb-2">
              <FaIdCard className="text-blue-600" /> Angaben gemäß § 5 TMG
            </h5>
            <p className="text-gray-700 leading-relaxed">
              Apacarebox GmbH
              <br /> Musterstraße 123
              <br /> 10115 Berlin
            </p>
          </section>
          <section className="rounded-xl border border-slate-200 p-5">
            <h5 className="font-semibold text-gray-900 flex items-center gap-2 mb-2">
              <FaIdCard className="text-blue-600" /> Vertreten durch
            </h5>
            <p className="text-gray-700">Geschäftsführer: Max Mustermann</p>
          </section>
          <section className="rounded-xl border border-slate-200 p-5 grid sm:grid-cols-2 gap-4">
            <div>
              <h6 className="text-gray-800 font-semibold mb-1">Kontakt</h6>
              <p className="text-gray-700">
                Telefon: (030) 12345678
                <br /> E-Mail: portfolio@example.invalid
              </p>
            </div>
            <div>
              <h6 className="text-gray-800 font-semibold mb-1">Registereintrag</h6>
              <p className="text-gray-700">
                Registergericht: Amtsgericht Berlin‑Charlottenburg
                <br /> Registernummer: HRB 123456
              </p>
            </div>
          </section>
          <section className="rounded-xl border border-slate-200 p-5">
            <h5 className="font-semibold text-gray-900 flex items-center gap-2 mb-2">
              <FaBalanceScale className="text-blue-600" /> Umsatzsteuer‑ID
            </h5>
            <p className="text-gray-700">
              USt-IdNr. gemäß §27a UStG:{' '}
              <span className="font-mono tracking-wide bg-slate-100 px-2 py-0.5 rounded">DE 123456789</span>
            </p>
          </section>
          <p className="text-xs text-gray-500 flex items-center gap-2">
            <FaGavel /> Rechtshinweis: Inhalte wurden mit größter Sorgfalt erstellt, jedoch ohne Gewähr auf Vollständigkeit oder Aktualität.
          </p>
        </div>
      </Modal>
      {/* Datenschutz modal */}
      <Modal
        isOpen={showDatenschutz}
        onClose={() => setShowDatenschutz(false)}
        title="Datenschutzerklärung"
      >
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 p-5">
            <h5 className="font-semibold text-gray-900 flex items-center gap-2 mb-2">
              <FaShieldAlt className="text-blue-600" /> 1. Datenschutz auf einen Blick
            </h5>
            <p className="text-gray-700">
              Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Vorschriften.
            </p>
          </section>
          <section className="rounded-xl border border-slate-200 p-5 grid sm:grid-cols-2 gap-4">
            <div>
              <h6 className="text-gray-800 font-semibold mb-1">2. Verantwortliche Stelle</h6>
              <p className="text-gray-700">
                Apacarebox GmbH, Musterstraße 123, 10115 Berlin
                <br /> E-Mail: portfolio@example.invalid
              </p>
            </div>
            <div>
              <h6 className="text-gray-800 font-semibold mb-1">3. Zwecke der Verarbeitung</h6>
              <p className="text-gray-700">
                Kontaktaufnahme, Angebotserstellung, Vertragsdurchführung und Service‑Kommunikation.
              </p>
            </div>
          </section>
          <section className="rounded-xl border border-slate-200 p-5">
            <h6 className="text-gray-800 font-semibold mb-2">4. Ihre Rechte</h6>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Auskunft, Berichtigung, Löschung, Einschränkung</li>
              <li>Datenübertragbarkeit</li>
              <li>Widerspruch gegen Verarbeitung</li>
              <li>Beschwerde bei einer Aufsichtsbehörde</li>
            </ul>
          </section>
          <section className="rounded-xl border border-slate-200 p-5">
            <h6 className="text-gray-800 font-semibold mb-2">5. Speicherdauer</h6>
            <p className="text-gray-700">
              Wir speichern personenbezogene Daten nur so lange, wie es für die jeweiligen Zwecke oder gesetzliche
              Aufbewahrungsfristen erforderlich ist.
            </p>
          </section>
        </div>
      </Modal>
      {scrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          data-aos="zoom-in"
          data-aos-delay="100"
          className="fixed bottom-6 right-6 z-[60] bg-blue-600 text-white w-12 h-12 rounded-full shadow-lg hover:bg-blue-700 transition flex items-center justify-center"
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  );
};

export default App;