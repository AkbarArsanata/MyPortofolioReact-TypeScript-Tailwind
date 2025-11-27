// src/components/Contact.tsx
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

interface FormData {
    name: string;
    email: string;
    message: string;
}

export default function Contact() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Contoh: Log ke konsol. Gantilah dengan logika pengiriman sebenarnya (misalnya, kirim ke API).
        console.log('Form Data:', formData);

        // Contoh sederhana untuk menangani pengiriman (bisa diganti dengan fetch ke backend)
        alert(`Terima kasih, ${formData.name}! Pesan kamu telah diterima.`);
        // Reset form setelah submit
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Hubungi Saya</h2>
                <div className="max-w-2xl mx-auto bg-gray-50 p-8 rounded-lg shadow-md">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nama Lengkap</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Masukkan nama kamu"
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Masukkan email kamu"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Pesan</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Tulis pesan kamu di sini..."
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                            Kirim Pesan
                        </button>
                    </form>

                    {/* Atau Tautan Kontak Alternatif */}
                    <div className="mt-8 text-center">
                        <p className="text-gray-600">Atau hubungi saya langsung melalui:</p>
                        <div className="mt-4 space-y-2">
                            <p className="text-gray-700">Email: <a href="mailto:arif@example.com" className="text-blue-600 hover:underline">arif@example.com</a></p>
                            <p className="text-gray-700">Telepon: <a href="tel:+621234567890" className="text-blue-600 hover:underline">+62 123 456 7890</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}