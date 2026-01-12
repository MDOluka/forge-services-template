const services = [
  { title: "Engineering Solutions", desc: "Industrial and civil engineering services.", color: "from-primary to-secondary" },
  { title: "ICT & Networking", desc: "IT infrastructure, networking, and support.", color: "from-secondary to-accent" },
  { title: "Automation", desc: "Industrial and home automation services.", color: "from-accent to-primary" },
  { title: "Maintenance & Repair", desc: "Fast and reliable technical support.", color: "from-primary to-accent" },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">Our Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div key={i} className={`p-6 rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-lg hover:scale-105 transition transform`}>
              <h3 className="text-2xl font-semibold mb-2">{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
