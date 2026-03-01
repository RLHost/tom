import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Amanda Silva",
      text: "O Tom não fez apenas uma maquiagem, ele me devolveu a confiança! Fui a madrinha mais elogiada do casamento e a maquiagem durou até o dia seguinte intacta."
    },
    {
      name: "Carolina Mendes",
      text: "Sempre tive medo de cortar o cabelo curto. O estudo visagista que ele fez me deixou tão segura, e o resultado final foi libertador. Nunca me senti tão linda."
    },
    {
      name: "Juliana Costa",
      text: "Atendimento impecável do início ao fim. As mechas ficaram no tom exato que eu sonhava e meu cabelo continua super saudável. Profissional maravilhoso!"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-beauty-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-beauty-900 mb-6">
            Vidas Transformadas
          </h2>
          <p className="text-lg text-beauty-700">
            Não acredite apenas em minhas palavras. Veja o que mulheres reais dizem sobre a experiência.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-beauty-50 p-8 rounded-[2rem] shadow-xl shadow-beauty-900/5 relative"
            >
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent-500 text-accent-500" />
                ))}
              </div>
              <p className="text-beauty-800 italic mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <div className="font-bold text-beauty-900">
                {review.name}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/5511969093624?text=Olá,%20vi%20os%20depoimentos%20e%20quero%20agendar%20meu%20horário!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent-600 text-white px-10 py-5 rounded-full text-xl font-bold shadow-2xl shadow-accent-600/30 hover:bg-accent-500 transition-colors"
          >
            Garantir Minha Transformação Agora
          </motion.a>
        </div>
      </div>
    </section>
  );
}