export default function Footer() {
  return (
    <footer className="w-full bg-neutral-900 text-white py-10 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Description */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-wide">RealEstate</h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            Premium real estate solutions offering trusted services, property
            management, and investment opportunities with professionalism.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-blue-500 transition">About Us</li>
            <li className="hover:text-blue-500 transition">Properties</li>
            <li className="hover:text-blue-500 transition">Agents</li>
            <li className="hover:text-blue-500 transition">Blog</li>
            <li className="hover:text-blue-500 transition">Contact</li>
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Services</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-blue-500 transition">Buy Property</li>
            <li className="hover:text-blue-500 transition">Sell Property</li>
            <li className="hover:text-blue-500 transition">Rent Property</li>
            <li className="hover:text-blue-500 transition">Property Management</li>
            <li className="hover:text-blue-500 transition">Investment Advisory</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Contact</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Email: info@realestate.com</li>
            <li>Phone: +20 123 456 7890</li>
            <li>Location: Cairo, Egypt</li>
          </ul>
        </div>
      </div>

      {/* Social */}
      <div className="mt-10 flex items-center justify-center gap-6 text-gray-400 text-xl">
        <i className="ri-facebook-fill hover:text-blue-500 transition-transform duration-200 hover:scale-110"></i>
        <i className="ri-instagram-line hover:text-blue-500 transition-transform duration-200 hover:scale-110"></i>
        <i className="ri-linkedin-fill hover:text-blue-500 transition-transform duration-200 hover:scale-110"></i>
        <i className="ri-twitter-x-line hover:text-blue-500 transition-transform duration-200 hover:scale-110"></i>
      </div>

      {/* Bottom */}
      <div className="border-t border-neutral-800 mt-10 pt-6 text-center text-neutral-600 text-sm">
        © {new Date().getFullYear()} RealEstate. All rights reserved.
      </div>
    </footer>
  );
}
