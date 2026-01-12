import { useState } from "react";
const API_BASE = "http://localhost:4000"; // your backend server

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("Message sent successfully.");
        setForm({ name: "", email: "", message: "" });
      } else setStatus("Failed to send message.");
    } catch (err) {
      setStatus("Server error.");
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-r from-primary to-accent text-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-10">Contact Us</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="w-full p-3 rounded bg-white text-black"/>
          <input type="email" placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required className="w-full p-3 rounded bg-white text-black"/>
          <textarea placeholder="Your Message" rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required className="w-full p-3 rounded bg-white text-black"></textarea>
          <button type="submit" className="bg-secondary px-6 py-3 rounded-lg shadow-lg font-semibold hover:scale-105 transition transform">Send Message</button>
          {status && <p className="mt-2 text-white">{status}</p>}
        </form>
      </div>
    </section>
  )
}
