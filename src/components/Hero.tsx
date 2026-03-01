import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80"
          alt="Mulher com cabelo e maquiagem impecáveis"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-beauty-50/95 via-beauty-50/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-beauty-100/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-beauty-200">
              <Sparkles className="w-4 h-4 text-accent-600" />
              <span className="text-sm font-medium text-beauty-800 tracking-wide uppercase">Cabeleireiro & Maquiador Profissional</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-beauty-900 leading-tight mb-6">
              Revele a Sua <span className="text-accent-600 italic">Melhor Versão</span> Todos os Dias.
            </h1>
            
            <p className="text-lg md:text-xl text-beauty-800 mb-10 leading-relaxed max-w-xl">
              Cortes que valorizam seus traços e maquiagens que não derretem. Recupere sua autoestima e sinta-se deslumbrante em qualquer ocasião.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/5511969093624?text=Olá,%20quero%20agendar%20minha%20transformação!"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center bg-beauty-900 text-beauty-50 px-8 py-4 rounded-full text-lg font-medium hover:bg-beauty-800 transition-all duration-300 shadow-xl shadow-beauty-900/20 hover:-translate-y-1"
              >
                Quero Agendar Minha Transformação
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}