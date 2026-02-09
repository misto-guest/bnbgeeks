export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-rose-50 py-16 md:py-20 lg:py-24 px-4 sm:px-6 animate-fade-in-up">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <div 
              className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-6 animate-pulse-soft"
              role="alert"
              aria-live="polite"
            >
              🎉 Save 50% on Your First 3 Months! Use Code: WELCOME50
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-rose-500 bg-clip-text text-transparent leading-tight">
              Be Seen First on Airbnb
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed">
              More Views, More Bookings. We help your Airbnb show up where it matters - page one.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="#pricing" 
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-600 to-rose-500 text-white rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-200 focus-visible:ring-4 focus-visible:ring-orange-300"
                aria-label="Get started with BNB Geeks pricing plans"
              >
                Get Started
              </a>
              <a 
                href="#how-it-works" 
                className="w-full sm:w-auto px-8 py-4 bg-white text-orange-700 border-2 border-orange-200 rounded-xl font-semibold hover:shadow-lg hover:border-orange-300 hover:bg-orange-50 transition-all duration-200 focus-visible:ring-4 focus-visible:ring-orange-200"
                aria-label="Learn how BNB Geeks works"
              >
                Learn How
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-white" aria-labelledby="what-we-do-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 id="what-we-do-heading" className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">What We Do</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Most Airbnb listings get lost in search results - even great ones. We get you to page one where guests actually book.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <div 
              className="group p-6 md:p-8 bg-gradient-to-br from-orange-50 to-white rounded-2xl border border-orange-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              role="article"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-xl md:text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">🎯</div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-gray-900">Page One Rankings</h3>
              <p className="text-gray-600 leading-relaxed">We improve your Airbnb ranking using proven SEO methods to get you on page one.</p>
            </div>

            <div 
              className="group p-6 md:p-8 bg-gradient-to-br from-rose-50 to-white rounded-2xl border border-rose-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              role="article"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-rose-500 rounded-2xl flex items-center justify-center text-white text-xl md:text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">📈</div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-gray-900">Increase Visibility</h3>
              <p className="text-gray-600 leading-relaxed">Boost your visibility and attract more guests without cutting your prices.</p>
            </div>

            <div 
              className="group p-6 md:p-8 bg-gradient-to-br from-amber-50 to-white rounded-2xl border border-amber-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              role="article"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-amber-500 rounded-2xl flex items-center justify-center text-white text-xl md:text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">💰</div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-gray-900">More Bookings</h3>
              <p className="text-gray-600 leading-relaxed">Turn visibility into revenue with proven optimization strategies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-white to-orange-50" aria-labelledby="pricing-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 id="pricing-heading" className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Simple, Transparent Pricing</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              3-month campaigns with guaranteed results or your money back
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Basic Plan */}
            <div 
              className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 p-6 md:p-8 hover:border-orange-300 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              role="article"
            >
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Basic</h3>
              <div className="mb-6">
                <span className="text-3xl md:text-4xl font-bold text-gray-900">$149</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8" role="list">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Boost 1 Airbnb listing (max 600 search results)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">3 months boost</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Guaranteed Top 7 ranking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Free ranking guide (worth $149)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Custom optimized description</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Personal account manager</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Free rank tracker</span>
                </li>
              </ul>
              <a 
                href="#contact" 
                className="block w-full text-center px-6 py-3 bg-gradient-to-r from-orange-600 to-rose-500 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 focus-visible:ring-4 focus-visible:ring-orange-300"
                aria-label="Get started with Basic plan"
              >
                Get Started
              </a>
            </div>

            {/* Standard Plan */}
            <div 
              className="bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl shadow-xl p-6 md:p-8 transform md:scale-105 hover:scale-110 transition-all duration-300 relative overflow-hidden"
              role="article"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-1 inline-block text-white text-xs md:text-sm font-semibold mb-4">
                  MOST POPULAR
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Standard</h3>
                <div className="mb-6">
                  <span className="text-4xl md:text-5xl font-bold text-white">$199</span>
                  <span className="text-white/80">/month</span>
                </div>
                <ul className="space-y-3 mb-8" role="list">
                  <li className="flex items-start">
                    <span className="text-white mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                    <span className="text-white text-sm md:text-base">Boost 1 Airbnb listing (max 800 search results)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                    <span className="text-white text-sm md:text-base">3 months boost</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                    <span className="text-white text-sm md:text-base">Guaranteed Top 7 ranking</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                    <span className="text-white text-sm md:text-base">Free ranking guide (worth $149)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                    <span className="text-white text-sm md:text-base">Custom optimized description</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                    <span className="text-white text-sm md:text-base">Personal account manager</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                    <span className="text-white text-sm md:text-base">Free rank tracker</span>
                  </li>
                </ul>
                <a 
                  href="#contact" 
                  className="block w-full text-center px-6 py-3 bg-white text-orange-600 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 focus-visible:ring-4 focus-visible:ring-white"
                  aria-label="Get started with Standard plan"
                >
                  Get Started
                </a>
              </div>
            </div>

            {/* Premium Plan */}
            <div 
              className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 p-6 md:p-8 hover:border-orange-300 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              role="article"
            >
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Premium</h3>
              <div className="mb-6">
                <span className="text-3xl md:text-4xl font-bold text-gray-900">$249</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8" role="list">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Boost 1 Airbnb listing (max 1000+ search results)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">3 months boost</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Guaranteed Top 7 ranking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Free ranking guide (worth $149)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Custom optimized description</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Personal account manager</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0" aria-hidden="true">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Free rank tracker</span>
                </li>
              </ul>
              <a 
                href="#contact" 
                className="block w-full text-center px-6 py-3 bg-gradient-to-r from-orange-600 to-rose-500 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 focus-visible:ring-4 focus-visible:ring-orange-300"
                aria-label="Get started with Premium plan"
              >
                Get Started
              </a>
            </div>
          </div>

          <div className="text-center mt-10 md:mt-12 px-4">
            <p className="text-base md:text-lg text-gray-700 font-semibold mb-4">🎁 Not ranking on Page 1 during the campaign? 100% Refund!</p>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-3xl mx-auto">All plans include free onpage ranking guide, custom optimized listing description, personal account manager, and free Airbnb rank tracker.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 md:py-20 px-4 sm:px-6 bg-white" aria-labelledby="how-it-works-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 id="how-it-works-heading" className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">How It Works</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our "Done For You" service handles everything while you relax
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center group">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-2xl md:text-3xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">1</div>
              <h3 className="text-lg md:text-xl font-bold mb-4 text-gray-900">Choose Your Plan</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">Select the pricing plan that works best for you and fill out the order details.</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center text-white text-2xl md:text-3xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">2</div>
              <h3 className="text-lg md:text-xl font-bold mb-4 text-gray-900">Receive Your Guide</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">Get your free ranking guide and follow step-by-step instructions to optimize your listing.</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center text-white text-2xl md:text-3xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">3</div>
              <h3 className="text-lg md:text-xl font-bold mb-4 text-gray-900">We Launch Campaign</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">After 48 hours, we launch your SEO campaign and manage everything. Expect results in 10 days!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-orange-50 to-white" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 id="team-heading" className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Our Team</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Meet the experts behind your Airbnb success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
            <div className="text-center group">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-orange-400 to-rose-400 rounded-full flex items-center justify-center text-white text-3xl md:text-4xl font-bold mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">B</div>
              <h3 className="text-base md:text-lg font-bold text-gray-900">Bram</h3>
              <p className="text-gray-600 text-sm">CEO</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center text-white text-3xl md:text-4xl font-bold mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">P</div>
              <h3 className="text-base md:text-lg font-bold text-gray-900">Paul</h3>
              <p className="text-gray-600 text-sm">CFO</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white text-3xl md:text-4xl font-bold mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">J</div>
              <h3 className="text-base md:text-lg font-bold text-gray-900">Jeanie</h3>
              <p className="text-gray-600 text-sm">Customer Support</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white text-3xl md:text-4xl font-bold mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">S</div>
              <h3 className="text-base md:text-lg font-bold text-gray-900">Stefan</h3>
              <p className="text-gray-600 text-sm">General Manager</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-white" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 id="testimonials-heading" className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Hosts We've Helped</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real results from real hosts who ranked on page one
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <div 
              className="bg-gradient-to-br from-orange-50 to-white p-6 md:p-8 rounded-2xl border border-orange-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              role="article"
            >
              <div className="flex items-center mb-4" aria-label="5 out of 5 stars">
                <div className="text-yellow-500 text-lg">★★★★★</div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed text-sm md:text-base">"Went from zero to fully booked in 10 days. My Dubai Marina listing finally shows up on page one! Amazing service and super easy to set up!"</p>
              <p className="text-gray-900 font-semibold">— Sami K.</p>
              <p className="text-sm text-gray-500">Dubai Marina Host</p>
            </div>

            <div 
              className="bg-gradient-to-br from-rose-50 to-white p-6 md:p-8 rounded-2xl border border-rose-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              role="article"
            >
              <div className="flex items-center mb-4" aria-label="5 out of 5 stars">
                <div className="text-yellow-500 text-lg">★★★★★</div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed text-sm md:text-base">"More views, more bookings. Easy and worth it. I followed their steps, they handled the heavy lifting, and now I'm getting 3x the bookings."</p>
              <p className="text-gray-900 font-semibold">— Jenna R.</p>
              <p className="text-sm text-gray-500">Airbnb Superhost</p>
            </div>

            <div 
              className="bg-gradient-to-br from-amber-50 to-white p-6 md:p-8 rounded-2xl border border-amber-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              role="article"
            >
              <div className="flex items-center mb-4" aria-label="5 out of 5 stars">
                <div className="text-yellow-500 text-lg">★★★★★</div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed text-sm md:text-base">"They did what they promised, so can't complain! They ranked my AirBnB on the 6th day actually 👍"</p>
              <p className="text-gray-900 font-semibold">— Guntar A.</p>
              <p className="text-sm text-gray-500">Property Investor</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-r from-orange-600 to-rose-500" aria-labelledby="cta-heading">
        <div className="max-w-4xl mx-auto text-center">
          <h2 id="cta-heading" className="text-3xl sm:text-4xl font-bold mb-6 text-white">Ready to Get More Bookings?</h2>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Join hundreds of hosts who've moved from invisible to fully booked
          </p>
          <a 
            href="#pricing" 
            className="inline-block px-8 md:px-10 py-4 bg-white text-orange-600 rounded-xl font-semibold text-base md:text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 focus-visible:ring-4 focus-visible:ring-white"
            aria-label="Start ranking your Airbnb listing today"
          >
            Start Ranking Today
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6" role="contentinfo">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-xl md:text-2xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
            BNB Geeks
          </h3>
          <p className="mb-6 text-sm md:text-base">Professional Airbnb SEO Services</p>
          <nav className="flex justify-center flex-wrap gap-4 md:gap-8 mb-8" aria-label="Footer navigation">
            <a href="#" className="hover:text-orange-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded">About</a>
            <a href="#" className="hover:text-orange-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded">Case Studies</a>
            <a href="#" className="hover:text-orange-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded">FAQ</a>
            <a href="#" className="hover:text-orange-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded">Contact</a>
          </nav>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
            © 2026 BNB Geeks. All rights reserved. | Helping Airbnb hosts rank on page one since 2023.
          </p>
        </div>
      </footer>
    </main>
  );
}