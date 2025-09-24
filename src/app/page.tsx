export default function Home() {
  return (
    <section className="relative">

      {/* Hero Section */}
      <div className="relative bg-green-700 text-white">
        <img
          src="green.jpg"
          alt="Environmental Hero"
          className="w-full h-96 object-cover brightness-50"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">Smart Environmental Hub</h1>
          <p className="text-xl mb-6 drop-shadow-md">
            Monitoring air, water, forests, and climate with cutting-edge smart technology.
          </p>
          <button className="bg-gradient-to-r from-green-400 via-yellow-400 to-blue-400 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
            Learn More
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-10">Our Monitoring Focus</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-green-100 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105">
            <h3 className="text-2xl font-semibold mb-2 text-green-800">Air Quality</h3>
            <p className="text-gray-700">Monitor pollution levels and improve urban air quality.</p>
          </div>
          <div className="p-6 bg-green-100 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105">
            <h3 className="text-2xl font-semibold mb-2 text-green-800">Water Levels</h3>
            <p className="text-gray-700">Track rivers, lakes, and groundwater for sustainability.</p>
          </div>
          <div className="p-6 bg-green-100 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105">
            <h3 className="text-2xl font-semibold mb-2 text-green-800">Forest Coverage</h3>
            <p className="text-gray-700">Analyze forest health and tree coverage using smart sensors.</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">Contact Us</h2>
        <p className="text-gray-700 mb-6">
          Reach out for collaboration on smart environmental monitoring and sustainability projects.
        </p>
        <button className="bg-gradient-to-r from-green-400 via-yellow-400 to-blue-400 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
          Get in Touch
        </button>
      </div>

    </section>
  );
}
