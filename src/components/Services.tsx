import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "Corte Visagista",
      desc: "Um estudo completo do seu rosto para criar um corte que realça sua beleza natural e transmite a mensagem certa.",
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=800&q=80",
      benefits: ["Análise de formato de rosto", "Praticidade para o dia a dia", "Técnicas internacionais"]
    },
    {
      title: "Maquiagem HD Premium",
      desc: "Produção impecável de alta durabilidade para noivas, madrinhas e eventos. Pele blindada resistente a lágrimas e suor.",
      image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
      benefits: ["Produtos importados", "Pele blindada resistente", "Realce sem exageros"]
    },
    {
      title: "Coloração & Mechas",
      desc: "Iluminação estratégica que respeita a saúde do fio, criando dimensão e um brilho luxuoso para o seu cabelo.",
      image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80",
      benefits: ["Proteção da fibra capilar", "Tons personalizados", "Manutenção simplificada"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-beauty-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-accent-600 font-medium tracking-widest uppercase text-sm">A Solução Definitiva</span>
          <h2 className="text-4xl md:text-5xl font-bold text-beauty-900 mt-4 mb-6">
            Eleve Sua Imagem ao Nível Premium
          </h2>
          <p className="text-lg text-beauty-700 max-w-2xl mx-auto">
            Serviços exclusivos desenhados para transformar não apenas o seu visual, mas a forma como você se enxerga e como o mundo te vê.
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
            >
              <div className="w-full lg:w-1/2 relative">
                <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-beauty-900/10">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Decorative blob */}
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-beauty-100 rounded-[3rem] rotate-3"></div>
              </div>

              <div className="w-full lg:w-1/2 space-y-8">
                <h3 className="text-3xl md:text-4xl font-bold text-beauty-900">{service.title}</h3>
                <p className="text-lg text-beauty-700 leading-relaxed">
                  {service.desc}
                </p>
                <ul className="space-y-4">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center text-beauty-800">
                      <CheckCircle2 className="w-6 h-6 text-accent-600 mr-3 flex-shrink-0" />
                      <span className="text-lg">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6">
                  <a
                    href={`https://wa.me/5511969093624?text=Olá,%20tenho%20interesse%20no%20serviço%20de%20${service.title}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-transparent border-2 border-beauty-900 text-beauty-900 px-8 py-3 rounded-full hover:bg-beauty-900 hover:text-beauty-50 transition-colors font-medium"
                  >
                    Reservar Este Serviço
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}