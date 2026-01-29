import { useState } from "react";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white p-4 text-black">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold">Tinyabdu</h1>

                {/* Desktop menu */}
                <ul className="hidden md:flex space-x-6">
                    <li>
                        <a href="#" className="text-gray-600 hover:text-black">Home</a>
                    </li>
                    <li>
                        <a href="#" className="text-gray-600 hover:text-black">About</a>
                    </li>
                    <li>
                        <a href="#" className="text-gray-600 hover:text-black">Showcase</a>
                    </li>
                </ul>
                <div className='hidden md:flex flex gap-4'>
                    <button className="px-5 py-1.5 bg-black text-white rounded-lg hover:bg-gray-600 text-white transition">
                        Hire me
                    </button>
                    <button className="px-5 py-1.5 border border-black rounded-lg hover:bg-gray-600 hover:text-white transition">
                        Blogs
                    </button>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <ul className="flex flex-col space-y-3 mt-4 md:hidden">
                    <li>
                        <a href="#" className="hover:text-gray-300">Home</a>
                    </li>
                    <li>
                        <a href="#" className="hover:text-gray-300">About</a>
                    </li>
                    <li>
                        <a href="#" className="hover:text-gray-300">Showcase</a>
                    </li>
                </ul>
            )}
        </nav>
    );
}

export default Navbar;
