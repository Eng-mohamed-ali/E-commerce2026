import { MessageCircle } from 'lucide-react';

function CustomFab() {
    const handleClick = () => {
        alert('Action performed!');
    };

    return (
        <button
            onClick={handleClick}
            className="fixed bottom-4 right-4 md:bottom-8 md:right-8
                 w-14 h-14 rounded-full
                 bg-[#FF6A00] text-white
                 flex items-center justify-center
                 shadow-lg z-50
                 transition duration-300 ease-in-out
                 hover:bg-[#e65c00] hover:scale-105"
        >
            <MessageCircle />
        </button>
    );
}

export default CustomFab;