"use client";

import { useEffect, useRef, useState } from "react";

function FadeUp({ children, className = "" }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} fade-up ${isVisible ? "fade-up-visible" : ""}`}
    >
      {children}
    </div>
  );
}

export default function ReensKitchenWebsite() {
  return (
    <main className="bg-black text-white">
      <style>{`
        .fade-up {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .fade-up-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-fade-up {
          opacity: 0;
          transform: translateY(24px);
          animation: heroFadeUp 0.8s ease forwards;
        }

        .hero-delay-1 {
          animation-delay: 0.15s;
        }

        .hero-delay-2 {
          animation-delay: 0.3s;
        }

        .hero-delay-3 {
          animation-delay: 0.45s;
        }

        .hero-delay-4 {
          animation-delay: 0.6s;
        }

        @keyframes heroFadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .whatsapp-pulse {
          animation: whatsappPulse 3s ease-in-out infinite;
        }

        @keyframes whatsappPulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.55);
          }

          50% {
            transform: scale(1.06);
            box-shadow: 0 0 0 14px rgba(220, 38, 38, 0);
          }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-red-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <img
            src="/logo.png"
            alt="Reen's Kitchen"
            className="h-24 w-auto"
          />

          <div className="hidden md:flex gap-8 text-sm uppercase tracking-wider">
            <a href="#story" className="hover:text-red-500 transition">
              Our Story
            </a>
            <a href="#products" className="hover:text-red-500 transition">
              Products
            </a>
            <a href="#video" className="hover:text-red-500 transition">
              Videos
            </a>
            <a href="#markets" className="hover:text-red-500 transition">
              Markets
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage: "url('/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "70% center",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="hero-fade-up hero-delay-1 inline-block border border-red-500 px-4 py-2 mb-6 text-sm uppercase tracking-widest">
              Durban Curry In A Box
            </div>

            <h1 className="hero-fade-up hero-delay-2 text-5xl md:text-7xl font-bold leading-tight mb-6">
              The Taste Of Durban.
              <br />
              Delivered Home.
            </h1>

            <p className="hero-fade-up hero-delay-3 text-xl text-gray-300 mb-10 leading-relaxed">
              Authentic Durban curry kits crafted from generations of family
              recipes. Measured perfectly. Packed beautifully. Made for modern
              kitchens.
            </p>

            <div className="hero-fade-up hero-delay-4 flex flex-wrap gap-4">
              <a
                href="https://wa.me/27848164478"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 hover:scale-105 px-8 py-4 rounded-full font-semibold transition duration-300"
              >
                Order On WhatsApp
              </a>

              <a
                href="#products"
                className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black hover:scale-105 transition duration-300"
              >
                Explore Curry Kits
              </a>
            </div>
          </div>
        </div>
      </section>

      <FadeUp>
        {/* THREE GENERATIONS */}
        <section id="story" className="py-32 bg-black">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <img
                src="/three-generations.jpeg"
                alt="Three Generations"
                className="w-full max-h-[850px] object-cover rounded-3xl shadow-2xl border border-red-900"
              />
            </div>

            <div>
              <span className="text-red-500 uppercase tracking-[0.3em] text-sm">
                Our Heritage
              </span>

              <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-8 leading-tight">
                Three Generations.
                <br />
                One Passion.
              </h2>

              <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
                Reen&apos;s Kitchen was born from a love of authentic Durban
                cooking, passed down through generations of family tradition.
              </p>

              <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
                Every curry kit is inspired by recipes refined over decades,
                bringing the warmth, flavour and heritage of Durban homes into
                modern kitchens across South Africa.
              </p>

              <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                From grandmother to mother to daughter, the passion for good
                food, family and community remains at the heart of everything we
                do.
              </p>
            </div>
          </div>
        </section>
      </FadeUp>

      <FadeUp>
        {/* PRODUCTS */}
        <section
          id="products"
          className="py-24 bg-gradient-to-b from-black to-zinc-950"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-red-500 uppercase tracking-widest text-sm">
                Our Curry Range
              </span>

              <h2 className="text-5xl md:text-6xl font-bold mt-4 mb-6">
                Authentic Durban
                <br />
                Homechef Curry Kits
              </h2>

              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Crafted from generations of family recipes and carefully
                measured for convenience, Reen&apos;s Kitchen brings authentic
                Durban flavour into every home.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <a
                href="https://wa.me/27848164478"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/products.jpg"
                  alt="Reen's Kitchen Product Range"
                  className="w-full max-w-5xl mx-auto hover:scale-105 transition duration-300"
                />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-24">
              <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
                <h3 className="text-2xl font-bold mb-4 text-red-500">
                  Curry Kits
                </h3>

                <ul className="space-y-3 text-gray-300">
                  <li>Butter Chicken</li>
                  <li>Mince Curry</li>
                  <li>Lamb Korma</li>
                  <li>Chicken Korma</li>
                  <li>Lamb Curry</li>
                  <li>Chicken Curry</li>
                  <li>Veg Curry</li>
                </ul>
              </div>

              <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
                <h3 className="text-2xl font-bold mb-4 text-red-500">
                  Why Customers Love It
                </h3>

                <ul className="space-y-3 text-gray-300">
                  <li>Authentic Durban flavour</li>
                  <li>Pre-measured ingredients</li>
                  <li>Easy to prepare</li>
                  <li>Convenient and cost effective</li>
                  <li>Serves the whole family</li>
                </ul>
              </div>

              <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
                <h3 className="text-2xl font-bold mb-4 text-red-500">
                  Ready To Order?
                </h3>

                <p className="text-gray-300 mb-6">
                  Get your favourite Durban curry kit delivered and enjoy a
                  restaurant-quality curry experience at home.
                </p>

                <a
                  href="https://wa.me/27848164478"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-red-600 hover:bg-red-700 hover:scale-105 px-6 py-4 rounded-full font-semibold transition duration-300"
                >
                  Order On WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </FadeUp>

      <FadeUp>
        {/* VIDEO SECTION */}
        <section
          id="video"
          className="py-24 bg-black border-t border-red-900"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-red-500 uppercase tracking-widest text-sm">
                Watch The Experience
              </span>

              <h2 className="text-5xl font-bold mt-4 mb-6">
                From Box To
                <br />
                Durban Curry Perfection
              </h2>

              <p className="text-gray-400 max-w-3xl mx-auto text-lg">
                See how easy it is to create authentic Durban curry at home
                using Reen&apos;s Kitchen Homechef Curry Kits.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-red-900 shadow-2xl">
              <video controls className="w-full" poster="/hero.jpg">
                <source src="/reens-video.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>

            {/* YOUTUBE CHANNEL */}
            <div className="mt-20">
              <div className="text-center mb-10">
                <h3 className="text-4xl font-bold mb-4">
                  More From Reen&apos;s Kitchen
                </h3>

                <p className="text-gray-400">
                  Recipes, cooking tips, kitchen hacks and Durban curry
                  inspiration.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <iframe
                  className="w-full aspect-video rounded-3xl"
                  src="https://www.youtube.com/embed/FnhzqUXx9Oo?si=Caxh-4ig-UCsM6sE"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>

                <div className="bg-zinc-900 rounded-3xl p-10 flex flex-col justify-center">
                  <h4 className="text-3xl font-bold text-red-500 mb-4">
                    Subscribe On YouTube
                  </h4>

                  <p className="text-gray-300 mb-6">
                    Follow our journey through authentic Durban curry, Homechef
                    Curry Kits, cooking tips and kitchen inspiration.
                  </p>

                  <a
                    href="https://www.youtube.com/@reenskitchen8641"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-red-600 hover:bg-red-700 hover:scale-105 px-8 py-4 rounded-full font-semibold transition duration-300"
                  >
                    Visit YouTube Channel
                  </a>
                </div>
              </div>
            </div>

            <div className="text-center mt-10">
              <a
                href="https://wa.me/27848164478"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-red-600 hover:bg-red-700 hover:scale-105 px-8 py-4 rounded-full font-semibold transition duration-300"
              >
                Order On WhatsApp
              </a>
            </div>
          </div>
        </section>
      </FadeUp>

      <FadeUp>
        {/* MARKETS SECTION */}
        <section
          id="markets"
          className="py-24 bg-black border-t border-red-900"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-red-500 uppercase tracking-widest text-sm">
                Find Us At A Market Near You
              </span>

              <h2 className="text-5xl font-bold mt-4 mb-6">
                Meet Us In Person
              </h2>

              <p className="text-gray-400 max-w-3xl mx-auto text-lg">
                Reen&apos;s Kitchen regularly attends farmers markets, food
                markets and community events across Gauteng. Come taste, chat
                and stock up on your favourite Homechef Curry Kits.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
                <h3 className="text-2xl font-bold text-red-500 mb-6">
                  Regular Markets
                </h3>

                <ul className="space-y-4 text-gray-300 text-lg">
                  <li>Horwoods Farm Market - Every 1st Sunday of the Month</li>
                  <li>Eagle Canyon Market</li>
                  <li>Cedar Lakes Market</li>
                  <li>Fourways Gardens Market</li>
                  <li>Alberton Town Square Market</li>
                  <li>Bedford Night Market</li>
                </ul>
              </div>

              <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
                <h3 className="text-2xl font-bold text-red-500 mb-6">
                  Follow Our Market Schedule
                </h3>

                <p className="text-gray-300 mb-6">
                  Our pop-up market schedule changes throughout the year. Follow
                  us on Facebook to see where we&apos;ll be next and find a
                  market near you.
                </p>

                <a
                  href="https://www.facebook.com/reenskitchenza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-red-600 hover:bg-red-700 hover:scale-105 px-8 py-4 rounded-full font-semibold transition duration-300"
                >
                  Follow Us On Facebook
                </a>
              </div>
            </div>
          </div>
        </section>
      </FadeUp>

      <FadeUp>
        {/* FOOTER */}
        <footer className="bg-black border-t border-red-900 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              {/* BRAND */}
              <div>
                <img
                  src="/logo.png"
                  alt="Reen's Kitchen"
                  className="h-20 mb-6"
                />

                <p className="text-gray-400 leading-relaxed">
                  Authentic Durban Homechef Curry Kits inspired by generations
                  of family recipes. Bringing the taste of Durban into homes
                  across South Africa.
                </p>
              </div>

              {/* QUICK LINKS */}
              <div>
                <h3 className="text-xl font-bold text-red-500 mb-6">
                  Quick Links
                </h3>

                <ul className="space-y-3 text-gray-300">
                  <li>
                    <a href="#story" className="hover:text-red-500">
                      Our Story
                    </a>
                  </li>

                  <li>
                    <a href="#products" className="hover:text-red-500">
                      Products
                    </a>
                  </li>

                  <li>
                    <a href="#video" className="hover:text-red-500">
                      Videos
                    </a>
                  </li>

                  <li>
                    <a href="#markets" className="hover:text-red-500">
                      Markets
                    </a>
                  </li>
                </ul>
              </div>

              {/* CONTACT */}
              <div>
                <h3 className="text-xl font-bold text-red-500 mb-6">
                  Contact Us
                </h3>

                <div className="space-y-4 text-gray-300">
                  <p>
                    WhatsApp:
                    <br />
                    <a
                      href="https://wa.me/27848164478"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-red-500"
                    >
                      084 816 4478
                    </a>
                  </p>

                  <p>
                    Facebook:
                    <br />
                    <a
                      href="https://www.facebook.com/reenskitchenza"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-red-500"
                    >
                      Reen&apos;s Kitchen ZA
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-800 mt-12 pt-8 text-center">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} Reen&apos;s Kitchen. All Rights
                Reserved.
              </p>

              <p className="text-gray-600 text-sm mt-2">
                Made with love in South Africa
              </p>
            </div>
          </div>
        </footer>
      </FadeUp>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/27848164478"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-red-600 hover:bg-red-700 hover:scale-105 whatsapp-pulse px-6 py-4 rounded-full font-semibold shadow-2xl transition duration-300"
      >
        WhatsApp
      </a>
    </main>
  );
}