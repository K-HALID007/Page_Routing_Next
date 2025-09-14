import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-blue-600 text-white py-4  flex justify-center gap-10 shadow-md">
      <Link
        href="/"
        className="hover:text-yellow-300 font-medium transition-colors duration-200"
      >
        Home
      </Link>
      <Link
        href="/about"
        className="hover:text-yellow-300 font-medium transition-colors duration-200"
      >
        About Us
      </Link>
      <Link
        href="/services"
        className="hover:text-yellow-300 font-medium transition-colors duration-200"
      >
        Services
      </Link>
      <Link
        href="/contact"
        className="hover:text-yellow-300 font-medium transition-colors duration-200"
      >
        Contact
      </Link>
    </nav>
  );
}
