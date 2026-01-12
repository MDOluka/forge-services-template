export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-to-r from-primary to-secondary text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Elevate Your Business with Forge Services
          </h1>
          <p className="text-lg mb-6 drop-shadow-md">
            Innovative solutions for engineering, ICT, automation, and technical services.
          </p>
          <a href="#contact" className="bg-accent px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition transform inline-block font-semibold">
            Request a Quote
          </a>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-2xl text-black text-center">
          <p className="font-semibold text-xl">Reliable • Efficient • Modern</p>
        </div>
      </div>
    </section>
  )
}
