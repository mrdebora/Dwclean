import { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { ServiceCard } from '../components/ServiceCard';
import { Service, supabase } from '../lib/supabase';
import { Home, Building2, Wrench, Hammer, Zap, CheckCircle } from 'lucide-react';

type HomePageProps = {
  onNavigateToBooking: (service?: Service) => void;
};

export const HomePage = ({ onNavigateToBooking }: HomePageProps) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('active', true)
        .order('price', { ascending: true });

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: CheckCircle, title: 'Profissionais Qualificados', description: 'Equipe treinada e experiente' },
    { icon: CheckCircle, title: 'Equipamentos Modernos', description: 'Produtos de alta qualidade' },
    { icon: CheckCircle, title: 'Flexibilidade de Horários', description: 'Agendamento conforme sua disponibilidade' },
    { icon: CheckCircle, title: 'Satisfação Garantida', description: '100% de garantia nos serviços' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Hero onBookNow={() => onNavigateToBooking()} />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Nossos Serviços</h2>
            <p className="text-xl text-slate-600">Escolha o serviço ideal para suas necessidades</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onSelect={() => onNavigateToBooking(service)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Por Que Escolher a DW Clean?</h2>
            <p className="text-xl text-slate-600">Compromisso com a excelência em cada detalhe</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
                <feature.icon className="text-emerald-500 mb-4" size={40} />
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Pronto para Começar?</h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Agende seu serviço agora e experimente a diferença de um ambiente perfeitamente limpo
          </p>
          <button
            onClick={() => onNavigateToBooking()}
            className="px-10 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            Agendar Limpeza
          </button>
        </div>
      </section>
    </div>
  );
};
