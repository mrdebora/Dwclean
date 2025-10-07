import { Calendar } from 'lucide-react';

type HeroProps = {
  onBookNow: () => void;
};

export const Hero = ({ onBookNow }: HeroProps) => {
  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            Limpeza Profissional
            <span className="block text-emerald-600 mt-2">Para Seu Conforto</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto">
            Agende seu serviço de limpeza de forma rápida e fácil. Profissionais qualificados prontos para deixar seu espaço impecável.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onBookNow}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Calendar size={24} />
              Agendar Agora
            </button>
            <button className="px-8 py-4 bg-white hover:bg-slate-50 text-emerald-600 rounded-xl font-semibold text-lg transition-all shadow-md border-2 border-emerald-500">
              Ver Serviços
            </button>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
    </section>
  );
};
