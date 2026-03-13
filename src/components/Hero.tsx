import { Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-20">
      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col items-center text-center">
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-5xl font-bold mb-8 shadow-xl">
            PA
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Palukuru Asmitha
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            B.Tech Student | AI & Machine Learning | Web Developer
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-8 text-gray-600">
            <a href="tel:7702626193" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Phone size={20} />
              <span>77026 26193</span>
            </a>
            <a href="mailto:asmithapalukuru@gmail.com" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Mail size={20} />
              <span>asmithapalukuru@gmail.com</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin size={20} />
              <span>Nandyal, Andhra Pradesh</span>
            </div>
          </div>

          <div className="flex gap-4">
            <a
              href="#contact"
              className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
