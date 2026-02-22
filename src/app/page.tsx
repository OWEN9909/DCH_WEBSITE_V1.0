export default function Home() {
  return (
    <>
      <header className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white py-20 text-center">
        <div className="container max-w-6xl mx-auto px-5">
          <h1 className="text-5xl font-bold mb-5">Digital Care Home</h1>
          <p className="text-xl opacity-90">AI-Powered SaaS Platform for Residential Care Facilities</p>
        </div>
      </header>

      <section className="py-20 bg-gray-50">
        <div className="container max-w-6xl mx-auto px-5">
          <h2 className="text-4xl text-center mb-12 text-indigo-600 font-semibold">
            Transform Your Care Home Management
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
              <h3 className="text-indigo-600 mb-4 text-2xl font-semibold">🤖 Predictive Analytics</h3>
              <p className="text-gray-700">
                AI-driven insights to anticipate resident needs and optimize care delivery before issues arise.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
              <h3 className="text-indigo-600 mb-4 text-2xl font-semibold">🎙️ Speech-to-Text</h3>
              <p className="text-gray-700">
                Effortlessly document care notes with voice recognition, saving time and improving accuracy.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
              <h3 className="text-indigo-600 mb-4 text-2xl font-semibold">👥 Staff Management</h3>
              <p className="text-gray-700">
                Streamline scheduling, training, and performance tracking for your entire care team.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
              <h3 className="text-indigo-600 mb-4 text-2xl font-semibold">📋 Patient Care Documentation</h3>
              <p className="text-gray-700">
                Comprehensive digital records that ensure compliance and improve care continuity.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
              <h3 className="text-indigo-600 mb-4 text-2xl font-semibold">🔒 NHS Compliant</h3>
              <p className="text-gray-700">
                Fully compliant with NHS requirements and DSPT certified for data security.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
              <h3 className="text-indigo-600 mb-4 text-2xl font-semibold">📊 Real-Time Dashboards</h3>
              <p className="text-gray-700">
                Monitor key metrics and KPIs at a glance with intuitive, customizable dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-indigo-600 text-white py-20 text-center">
        <div className="container max-w-6xl mx-auto px-5">
          <h2 className="text-4xl font-semibold mb-8">Ready to Transform Your Care Home?</h2>
          <a
            href="#contact"
            className="inline-block bg-white text-indigo-600 px-10 py-4 rounded-md font-bold hover:bg-gray-100 transition-colors duration-300"
          >
            Get Started Today
          </a>
        </div>
      </section>

      <footer className="bg-gray-800 text-white text-center py-8">
        <div className="container max-w-6xl mx-auto px-5">
          <p>&copy; 2026 Digital Care Home. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
