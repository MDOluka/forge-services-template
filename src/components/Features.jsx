const features = [
  { title: "Fast Delivery", desc: "We ensure projects are completed on time.", icon: "🚀" },
  { title: "Expert Team", desc: "Skilled professionals in every field.", icon: "👷‍♂️" },
  { title: "Innovative Solutions", desc: "Modern solutions for modern problems.", icon: "💡" },
  { title: "Customer Focused", desc: "We listen and adapt to client needs.", icon: "🤝" },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-accent">Why Choose Us</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-6 rounded-xl border shadow hover:shadow-lg transition text-center">
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="text-2xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
