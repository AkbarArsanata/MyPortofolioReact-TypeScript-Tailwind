// src/components/Footer.tsx

// Gantilah URL dan informasi dengan milikmu
const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/arif' },
    { name: 'GitHub', url: 'https://github.com/arif' },
    { name: 'Twitter', url: 'https://twitter.com/arif' },
    // Tambahkan sosial media lainnya
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    {/* Nama atau Brand */}
                    <div className="mb-6 md:mb-0">
                        <h3 className="text-xl font-bold">Arif</h3>
                        <p className="text-gray-400 mt-2">Product Designer & IT Expert</p>
                    </div>

                    {/* Tautan Sosial */}
                    <div className="mb-6 md:mb-0">
                        <h4 className="text-lg font-semibold mb-4">Hubungi Saya</h4>
                        <div className="flex space-x-4">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-300 hover:text-white transition-colors duration-300"
                                    aria-label={`Kunjungi ${link.name}`}
                                >
                                    {link.name} {/* Gantilah dengan ikon jika kamu menggunakan library ikon */}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Hak Cipta */}
                    <div className="text-center md:text-right">
                        <p className="text-gray-400 text-sm">
                            &copy; {currentYear} Arif. Hak Cipta Dilindungi.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}