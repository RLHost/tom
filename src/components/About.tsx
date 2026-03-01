import { motion } from 'motion/react';
import { Star, Award, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-beauty-900 text-beauty-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-5/12"
          >
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bfc17484d20?auto=format&fit=crop&w=800&q=80" 
                alt="Tom Domingues trabalhando"
                className="rounded-[2rem] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-accent-600 rounded-[2rem] -z-0"></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-7/12 space-y-8"
          >
            <span className="text-accent-500 font-medium tracking-widest uppercase text-sm">A Autoridade Por Trás da Arte</span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Tom Domingues
            </h2>
            <p className="text-xl text-beauty-200 leading-relaxed">
              Com anos de dedicação exclusiva ao universo da beleza, minha missão não é apenas cortar cabelo ou aplicar maquiagem. É resgatar a sua essência.
            </p>
            <p className="text-beauty-300 leading-relaxed">
              Acredito que toda mulher possui uma beleza única que merece ser revelada com sofisticação e técnica. Utilizo os melhores produtos do mercado mundial aliados a um olhar visagista aguçado para criar resultados que impressionam pela naturalidade e elegância.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-beauty-800 flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent-500" />
                </div>
                <div>
                  <h4 className="font-bold">Técnica Refinada</h4>
                  <p className="text-sm text-beauty-300">Formação de excelência</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-beauty-800 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-accent-500" />
                </div>
                <div>
                  <h4 className="font-bold">Atendimento Premium</h4>
                  <p className="text-sm text-beauty-300">Foco total em você</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}