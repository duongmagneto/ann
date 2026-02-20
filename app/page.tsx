export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header / Nav - Advance Energy style */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="font-display text-2xl font-semibold">
            <span className="text-ann-blue">ANN</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-gray-600 hover:text-ann-blue transition-colors"
            >
              Home
            </a>
            <a
              href="#vision"
              className="text-gray-600 hover:text-ann-blue transition-colors"
            >
              About Us
            </a>
            <a
              href="#services"
              className="text-gray-600 hover:text-ann-blue transition-colors"
            >
              Services
            </a>
            <a
              href="#mission"
              className="text-gray-600 hover:text-ann-blue transition-colors"
            >
              Solutions
            </a>
            <a
              href="#contact"
              className="text-gray-600 hover:text-ann-blue transition-colors"
            >
              Contact
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-ann-red hover:bg-ann-red-dark text-white text-sm font-medium rounded transition-colors"
            >
              Request for Quote
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section - Advance Energy style: headline + tagline + description */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ann-blue via-ann-blue-dark to-ann-blue" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-ann-red rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl opacity-30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="font-display text-4xl md:text-6xl text-white mb-6 leading-tight">
           ANN Nguyen Solutions
          </h1>
          <p className="text-xl text-white/95 max-w-2xl mx-auto mb-6">
            Our expertise extends to new energy engineering, with a focus on
            innovation and reliability.
          </p>
          <p className="text-lg text-white/85 max-w-3xl mx-auto">
            As a new energy company, we provide advanced solutions and
            intelligent electrical systems. We custom design, manufacture, and
            deliver solar and wind farm protection control systems, low voltage
            power distribution panels for data centers and EV charging stations,
            and energy-efficient solutions tailored to customer needs.
          </p>
        </div>
      </section>

      {/* 4 Feature Cards - Advance Energy style */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Advanced Energy Solutions",
                desc: "We specialize in cutting-edge new energy systems designed for reliability and performance.",
              },
              {
                title: "High-Quality Installations",
                desc: "Our expert team delivers high-quality installations that ensure long-term efficiency and safety.",
              },
              {
                title: "Residential & Commercial Expertise",
                desc: "Whether for homes or businesses, our solutions are customized to fit each client's needs.",
              },
              {
                title: "User-Friendly & Efficient",
                desc: "We focus on user-friendly design and energy-efficient technology for a seamless experience.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 border border-gray-200 rounded-lg hover:border-ann-blue/30 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="font-display text-xl text-ann-blue mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision = OUR VALUES - Advance Energy style */}
      <section id="vision" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl text-ann-blue mb-8 text-center">
            OUR VALUES
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto text-center">
            To become a leading company in the new energy sector, delivering
            innovative, optimized, and energy-efficient solutions that create
            sustainable value for customers and communities. Our engineering team
            brings expertise in designing, testing, and operating renewable
            energy systems. Using advanced analytical tools, we ensure the
            highest standards of reliability, safety, and performance.
          </p>
        </div>
      </section>

      {/* Mission Cards - mapped to Solutions */}
      <section id="mission" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl text-ann-blue mb-12 text-center">
            Our Mission
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Advanced Solutions",
                desc: "Provide advanced new energy solutions and intelligent electrical systems tailored to customer needs.",
              },
              {
                title: "Performance & Efficiency",
                desc: "Enhance customer performance and operational efficiency through optimized, energy-saving solutions.",
              },
              {
                title: "International Standards",
                desc: "Supply high-quality electrical and technology equipment that meets international standards.",
              },
              {
                title: "Consulting & Design",
                desc: "Deliver professional consulting and design services that ensure optimal performance and long-term value.",
              },
              {
                title: "Safety & Reliability",
                desc: "Execute projects with the highest standards of safety, quality, and reliability.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 border border-gray-200 rounded-lg hover:border-ann-blue/30 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="font-display text-xl text-ann-blue mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR SERVICES - Advance Energy two-column layout */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl text-ann-blue mb-12 text-center">
            OUR SERVICES
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="font-display text-2xl text-ann-blue mb-6">
                Field Services
              </h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-ann-red mt-1">•</span>
                  <span>
                    Installation & testing of power transformers – ensuring IEEE
                    compliance
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-ann-red mt-1">•</span>
                  <span>
                    LV switchgear testing & troubleshooting per NETA standards
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-ann-red mt-1">•</span>
                  <span>Warranty repair & maintenance services</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="font-display text-2xl text-ann-blue mb-6">
                Engineering Services
              </h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-ann-red mt-1">•</span>
                  <span>
                    Arc flash studies & PE stamping – enhancing safety &
                    compliance
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-ann-red mt-1">•</span>
                  <span>
                    Seismic & structural analysis – ensuring mechanical
                    resilience
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-ann-red mt-1">•</span>
                  <span>
                    Transformer failure investigation & repair services
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO REACH US - Advance Energy contact section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl text-ann-blue mb-12 text-center">
            HOW TO REACH US
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-5xl mx-auto">
            <div>
              <h3 className="font-display text-lg text-ann-blue mb-3">
                Showroom & Sales Office
              </h3>
              <p className="text-gray-600">
                Thuc Duc
                <br />
                Ho Chi Minh City, Vietnam
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-ann-blue mb-3">
                Thu Duc
              </h3>
              <p className="text-gray-600">
                Thu Duc, Ho Chi Minh City, Vietnam
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-ann-blue mb-3">Sales</h3>
              <a
                href="mailto:ngocnt@annts.vn"
                className="text-ann-red hover:underline block"
              >
                ngocnt@annts.vn
              </a>
              <a
                href="mailto:ngoc.nguyenthai@annts.vn"
                className="text-ann-red hover:underline block mt-1"
              >
                ngoc.nguyenthai@annts.vn
              </a>
            </div>
            <div>
              <h3 className="font-display text-lg text-ann-blue mb-3">
                Contact
              </h3>
              <a
                href="tel:+842862729297"
                className="text-ann-red hover:underline block"
              >
                +84 2862729297
              </a>
              <a
                href="tel:+842862729297"
                className="text-ann-red hover:underline block mt-1"
              >
                +84 2862729297
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Advance Energy style with company description, links */}
      <footer className="bg-ann-blue-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
            <img
              src="/logo.jpg"
              alt="ANN"
              className="h-10 w-auto mb-4 opacity-95"
            />
              <p className="text-white/80 leading-relaxed max-w-md">
                ANN is specialized in advanced new energy solutions, intelligent
                electrical systems, solar & wind farm protection control systems,
                and low voltage power distribution panels for data centers &
                EV charging stations.
              </p>
              <div className="flex gap-4 mt-6">
                <a
                  href="#"
                  className="text-white/70 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-display text-lg mb-4">Products</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    EV PDS
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Power Distribution Panels
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Electrical Equipment
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-lg mb-4">Services</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Field Services
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Engineering Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Consulting & Design
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} ANN. Advanced New Energy Solutions.
              All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#contact" className="text-white/60 hover:text-white transition-colors">
                Contact
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Privacy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
