import { useState } from "react";
import { Link } from "react-router-dom";


function SearchBar() {
    return (
        <input
            type="text"
            placeholder="Search..."
            className="border px-3 py-1.5 rounded-xl focus:outline-none focus:ring-[#FF6A00]"
        />
    );
}

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white text-black">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

                <div className="flex items-center gap-8">
                    <h1 className="text-3xl font-bold">Logo</h1>
                    <ul className="hidden md:flex gap-6 text-base">
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/review">Review</Link></li>
                    </ul>
                </div>


                <div className="hidden md:flex items-center gap-6">
                    <SearchBar />

                    <div className="flex gap-4">
                        <Link to="/signup" className="px-5 py-1.5 bg-[#FF6A00] text-white rounded-lg hover:bg-[#e65c00] transition-colors duration-200 hover:opacity-90 transition">
                            Create Account
                        </Link>
                        <Link to="/login" className="px-5 py-1.5 border border-[#FF6A00] text-[#FF6A00] rounded-lg hover:bg-[#e65c00] transition-colors duration-200 hover:text-white">
                            Login
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden px-4 pb-4 space-y-4">
                    <ul className="flex flex-col gap-4">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/review">Review</Link></li>
                    </ul>
                    <button onClick={() => { alert("hello") }} className="w-full px-5 py-2 bg-[#FF6A00] text-white rounded-lg">
                        Create Account
                    </button>
                    <button onClick={() => { alert("hello") }} className="w-full px-5 py-2 border border-[#FF6A00] text-[#FF6A00] rounded-lg">
                        Login
                    </button>
                </div>
            )}
        </nav>
    );
}

// export default Navbar;


function Appbar() {
    const [appOpen, SetappOpen] = useState(false)
    return (
        <nav>
            <div>

            </div>
            {appOpen && (
                <div>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </div>

            )}
        </nav>
    )
}

export default Navbar;
