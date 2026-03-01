import { motion } from 'motion/react';
import { Frown, Clock, Scissors } from 'lucide-react';

export default function PainSection() {
  const pains = [
    {
      icon: <Frown className="w-8 h-8 text-accent-600" />,
      title: "Autoestima Escondida",
      desc: "Você se olha no espelho e sente que seu visual não reflete a mulher poderosa e elegante que você realmente é?"
    },
    {
      icon: <Scissors className="w-8 h-8 text-accent-600" />,
      title: "Cortes Sem Personalidade",
      desc: "Cansada de ir ao salão e sair com o mesmo corte padrão que não valoriza o formato do seu rosto?"
    },
    {
      icon: <Clock className="w-8 h-8 text-accent-600" />,
      title: "Maquiagem Que Derrete",
      desc: "Frustrada com produções que duram apenas a primeira hora da festa e te deixam insegura nas fotos?"
    }
  ];

  return (
    <section className="py-24 bg-beauty-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-beauty-900 mb-6"
          >
            Nós sabemos o quanto é frustrante não se sentir bem com a própria imagem.
          </motion.h2>
          <p className="text-lg text-beauty-700">
            Sua imagem é seu cartão de visitas. Quando ela não está alinhada com sua essência, você perde oportunidades e momentos preciosos por insegurança.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pains.map((pain, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-beauty-50 p-8 rounded-3xl shadow-lg shadow-beauty-900/5 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 bg-beauty-100 rounded-full flex items-center justify-center mb-6">
                {pain.icon}
              </div>
              <h3 className="text-xl font-bold text-beauty-900 mb-4">{pain.title}</h3>
              <p className="text-beauty-700 leading-relaxed">{pain.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}