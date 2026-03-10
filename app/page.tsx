export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-12">
        <nav className="flex justify-between items-center mb-16">
          <div className="text-2xl font-bold text-amber-900">🫏 Donkey's Hummus</div>
          <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full transition-colors">
            Order Now
          </button>
        </nav>

        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 leading-tight">
              Hoof-Crafted Hummus,<br />
              Burro-Approved Taste
            </h1>
            <p className="text-lg md:text-xl text-amber-800 max-w-lg">
              Made by donkeys, for humans. Our authentic Mediterranean hummus is slow-churned 
              to perfection using traditional recipes passed down through generations of wise donkeys.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg">
                Shop Hummus
              </button>
              <button className="bg-white hover:bg-amber-100 text-amber-900 px-8 py-4 rounded-full text-lg font-semibold transition-colors border-2 border-amber-600">
                Our Story
              </button>
            </div>
          </div>
          <div className="flex-1 w-full">
            <img 
              src="https://images.unsplash.com/photo-1589182337358-2cb63099350c?w=800&q=80" 
              alt="Happy donkey" 
              className="rounded-3xl shadow-2xl w-full max-w-lg mx-auto"
            />
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-16">
            Why Our Hummus is Hee-Hawsome
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-amber-50">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-amber-900 mb-3">100% Natural</h3>
              <p className="text-amber-800">
                Only the finest chickpeas, tahini, and olive oil. No artificial ingredients, 
                just pure donkey dedication.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-amber-50">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold text-amber-900 mb-3">Energy Boost</h3>
              <p className="text-amber-800">
                Packed with protein and fiber to give you donkey-level stamina throughout your day.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-amber-50">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-2xl font-bold text-amber-900 mb-3">Made with Love</h3>
              <p className="text-amber-800">
                Each batch is carefully crafted with the same care donkeys give to their favorite hay bales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-gradient-to-b from-amber-100 to-orange-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-16">
            Our Signature Flavors
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Classic Original', desc: 'Traditional recipe, timeless taste', emoji: '🥣' },
              { name: 'Roasted Garlic', desc: 'Bold flavor for the brave', emoji: '🧄' },
              { name: 'Spicy Harissa', desc: 'A kick with every dip', emoji: '🌶️' },
              { name: 'Lemon & Herb', desc: 'Fresh and zesty', emoji: '🍋' },
              { name: 'Roasted Red Pepper', desc: 'Sweet and smoky', emoji: '🫑' },
              { name: 'Black Bean', desc: 'A twist on tradition', emoji: '🫘' },
            ].map((flavor, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-3">{flavor.emoji}</div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">{flavor.name}</h3>
                <p className="text-amber-700 mb-4">{flavor.desc}</p>
                <button className="text-amber-600 font-semibold hover:text-amber-700">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-16">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-amber-50 p-8 rounded-2xl">
              <div className="text-3xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-amber-800 mb-4 italic">
                "I never knew hummus could be this good! The donkey really knows their stuff."
              </p>
              <p className="font-semibold text-amber-900">- Sarah M.</p>
            </div>
            <div className="bg-amber-50 p-8 rounded-2xl">
              <div className="text-3xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-amber-800 mb-4 italic">
                "My kids won't eat any other hummus now. Thanks a lot, donkey!"
              </p>
              <p className="font-semibold text-amber-900">- James L.</p>
            </div>
            <div className="bg-amber-50 p-8 rounded-2xl">
              <div className="text-3xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-amber-800 mb-4 italic">
                "Smooth, creamy, and absolutely delicious. Worth every penny!"
              </p>
              <p className="font-semibold text-amber-900">- Maria K.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-orange-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Try Donkey's Hummus?
          </h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have discovered the secret to great hummus.
          </p>
          <button className="bg-white hover:bg-amber-50 text-amber-900 px-12 py-5 rounded-full text-xl font-bold transition-colors shadow-xl">
            Order Your First Batch
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-amber-100 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-xl mb-4 text-white">Donkey's Hummus</h4>
              <p className="text-sm">Crafted with care by our expert donkey team since 2024.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">All Products</a></li>
                <li><a href="#" className="hover:text-white">Gift Sets</a></li>
                <li><a href="#" className="hover:text-white">Subscriptions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">About</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Our Story</a></li>
                <li><a href="#" className="hover:text-white">The Donkey Team</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Follow Us</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Instagram</a></li>
                <li><a href="#" className="hover:text-white">Facebook</a></li>
                <li><a href="#" className="hover:text-white">TikTok</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-amber-800 pt-8 text-center text-sm">
            <p>&copy; 2024 Donkey's Hummus. All rights reserved. 🫏</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
