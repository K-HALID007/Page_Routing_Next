import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-8 mt-10">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Nexcore Alliance. All rights
          reserved.
        </p>

        <div className="flex justify-center gap-8 mt-4">
          <a
            href="#"
            className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
          >
            Facebook
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-pink-400 transition-colors duration-200"
          >
            Instagram
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-blue-500 transition-colors duration-200"
          >
            X
          </a>
        </div>

        <div className="mt-4">
          <Link
            href="/privacy"
            className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
