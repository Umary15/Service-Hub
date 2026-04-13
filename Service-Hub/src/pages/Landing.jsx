import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
          Find Trusted Local<br />
          Freelancers <span className="text-indigo-600">Instantly</span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          No bidding. No middleman. Just real people offering real services in your area.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/browse"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all"
          >
            Browse Freelancers
          </Link>

          <Link
            to="/register"
            className="border-2 border-gray-900 hover:bg-gray-900 hover:text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all"
          >
            Join as a Freelancer
          </Link>
        </div>
      </div>

      {/* Trust / Features */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold mb-3">Easy Discovery</h3>
            <p className="text-gray-600">Browse by category and location. Find who you need in seconds.</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-2xl font-semibold mb-3">Direct Contact</h3>
            <p className="text-gray-600">Chat directly on WhatsApp. No complicated messaging system.</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-2xl font-semibold mb-3">Trusted Locals</h3>
            <p className="text-gray-600">Only verified freelancers. Real people serving your community.</p>
          </div>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="bg-gray-900 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to start earning?</h2>
        <p className="text-gray-400 mb-8">Join thousands of service providers getting direct customers</p>
        <Link
          to="/register"
          className="inline-block bg-white text-gray-900 px-10 py-4 rounded-2xl font-semibold hover:bg-gray-100"
        >
          Become a Freelancer →
        </Link>
      </div>
    </div>
  );
}