import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-beauty-900 text-beauty-100 py-16 border-t border-beauty-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-6">
              TOM DOMINGUES
            </h3>
            <p className="text-beauty-300 leading-relaxed mb-6">
              Especialista em revelar a sua melhor versão através de técnicas avançadas de corte, coloração e maquiagem.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/tomdomingues" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-beauty-800 flex items-center justify-center hover:bg-accent-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-beauty-300">
                <Phone className="w-5 h-5 mr-3 text-accent-500" />
                <a href="tel:+5511969093624" className="hover:text-white transition-colors">(11) 96909-3624</a>
              </li>
              <li className="flex items-start text-beauty-300">
                <MapPin className="w-5 h-5 mr-3 mt-1 text-accent-500 flex-shrink-0" />
                <span>Atendimento com hora marcada.<br/>Entre em contato para agendar.</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#hero" className="text-beauty-300 hover:text-white transition-colors">Início</a></li>
              <li><a href="#services" className="text-beauty-300 hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#about" className="text-beauty-300 hover:text-white transition-colors">Sobre</a></li>
              <li><a href="#testimonials" className="text-beauty-300 hover:text-white transition-colors">Depoimentos</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-beauty-800 mt-16 pt-8 text-center text-beauty-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Tom Domingues. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}