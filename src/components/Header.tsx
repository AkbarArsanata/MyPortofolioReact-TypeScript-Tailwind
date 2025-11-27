// src/components/Header.tsx

export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 py-4 backdrop-blur-md bg-slate-900/70 border-b border-slate-700/30 shadow-lg">
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo / Nama */}
                <div className="flex items-center space-x-2">
                    {/* Gantilah dengan logo kamu jika ada */}
                    <div className="w-10 h-10 rounded-full bg-linear-to-r from-green-400 to-blue-500 flex items-center justify-center">
                        <span className="font-bold text-slate-900">A</span>
                    </div>
                    <h1 className="text-xl font-bold bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                        Akbar
                    </h1>
                </div>

                {/* Navigasi */}
                <nav>
                    <ul className="flex space-x-6 md:space-x-8"> {/* Menambahkan space sedikit untuk md ke atas */}
                        <li><a href="#about" className="text-slate-300 hover:text-white transition-colors duration-200 font-medium">About</a></li>
                        <li><a href="#projects" className="text-slate-300 hover:text-white transition-colors duration-200 font-medium">Projects</a></li>
                        <li><a href="#certificates" className="text-slate-300 hover:text-white transition-colors duration-200 font-medium">Certificates</a></li>
                        <li><a href="#experience" className="text-slate-300 hover:text-white transition-colors duration-200 font-medium">Experience</a></li>
                        <li><a href="#contact" className="text-slate-300 hover:text-white transition-colors duration-200 font-medium">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}