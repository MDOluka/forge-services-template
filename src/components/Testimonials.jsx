const testimonials = [
  { name: "John Doe", feedback: "Forge Services transformed our business!", role: "CEO, TechCorp" },
  { name: "Mary Smith", feedback: "Professional and reliable team.", role: "Manager, BuildIt" },
  { name: "Peter Brown", feedback: "Creative solutions, excellent support.", role: "CTO, InnovateX" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">What Our Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <p className="italic mb-4">"{t.feedback}"</p>
              <p className="font-semibold">{t.name}</p>
              <p className="text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
