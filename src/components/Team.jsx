const team = [
  { name: "Alice Johnson", role: "CEO" },
  { name: "Bob Smith", role: "CTO" },
  { name: "Clara Adams", role: "Operations Manager" },
];

export default function Team() {
  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-secondary">Meet Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition text-center">
              <div className="w-32 h-32 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center text-3xl font-bold text-primary">{t.name[0]}</div>
              <p className="font-semibold text-xl">{t.name}</p>
              <p className="text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
