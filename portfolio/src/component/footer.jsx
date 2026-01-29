import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white text-gray-300 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:justify-between md:items-start gap-8">

        {/* Brand */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-black">Tinyabdu</h2>
          <p className="mt-2 text-sm text-black">
            Software Developer • Python • FastAPI • React
          </p>
        </div>

        {/* Navigation */}
        <div className="flex-1">
          <h3 className="text-black font-semibold mb-3">Links</h3>
          <ul className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 text-black">
            <li><a href="/projects" className="hover:text-gray-600">Projects</a></li>
            <li><Link to="/blog" className="hover:text-gray-600">Blog</Link></li>
            <li><a href="/contact" className="hover:text-gray-600">Contact</a></li>
          </ul>
        </div>

        {/* Social */}
        <div className="flex-1">
          <h3 className="text-black font-semibold mb-3">Connect</h3>
          <ul className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 text-black">
            <li>
              <a href="https://github.com/tinyabdu" target="_blank" className="hover:text-white">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/tinyabdu" target="_blank" className="hover:text-white">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://twitter.com/tinyabdu" target="_blank" className="hover:text-white">
                Twitter / X
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-black border-t border-gray-700 text-center py-4 text-sm mt-8">
        © {new Date().getFullYear()} Tinyabdu. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
