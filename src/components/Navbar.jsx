export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-lg fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary">Forge Services Pro</div>
        <div className="space-x-6 hidden md:flex font-semibold">
          <a href="#home" className="hover:text-secondary transition">Home</a>
          <a href="#services" className="hover:text-secondary transition">Services</a>
          <a href="#features" className="hover:text-secondary transition">Features</a>
          <a href="#team" className="hover:text-secondary transition">Team</a>
          <a href="#contact" className="hover:text-secondary transition">Contact</a>
        </div>
      </div>
    </nav>
  )
}
