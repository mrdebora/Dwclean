import { useState, useEffect } from 'react';
import { Service, supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Clock, MapPin, Home, FileText } from 'lucide-react';

type BookingPageProps = {
  selectedService?: Service;
  onSuccess: () => void;
};

export const BookingPage = ({ selectedService, onSuccess }: BookingPageProps) => {
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    service_id: selectedService?.id || '',
    booking_date: '',
    booking_time: '09:00',
    address: '',
    notes: '',
  });

  const [filters, setFilters] = useState({
    priceRange: 'all',
    duration: 'all',
  });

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
    }
  };

  const getFilteredServices = () => {
    return services.filter(service => {
      if (filters.priceRange === 'low' && service.price > 80) return false;
      if (filters.priceRange === 'medium' && (service.price < 80 || service.price > 150)) return false;
      if (filters.priceRange === 'high' && service.price < 150) return false;

      if (filters.duration === 'short' && service.duration_minutes > 120) return false;
      if (filters.duration === 'medium' && (service.duration_minutes < 120 || service.duration_minutes > 240)) return false;
      if (filters.duration === 'long' && service.duration_minutes < 240) return false;

      return true;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      alert('Por favor, faça login para agendar um serviço');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from('bookings')
        .insert({
          customer_id: user.id,
          service_id: formData.service_id,
          booking_date: formData.booking_date,
          booking_time: formData.booking_time,
          address: formData.address,
          notes: formData.notes,
          status: 'pending',
        });

      if (error) throw error;

      alert('Agendamento realizado com sucesso! Entraremos em contato em breve.');
      onSuccess();
    } catch (error: any) {
      console.error('Error creating booking:', error);
      alert('Erro ao criar agendamento: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const selectedServiceData = services.find(s => s.id === formData.service_id);

  const timeOptions = [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Agendar Serviço</h1>
          <p className="text-xl text-slate-600">Preencha os dados abaixo para concluir seu agendamento</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Filtros</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Faixa de Preço</label>
                  <select
                    value={filters.priceRange}
                    onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="all">Todos os preços</option>
                    <option value="low">Até €80</option>
                    <option value="medium">€80 - €150</option>
                    <option value="high">Acima de €150</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Duração</label>
                  <select
                    value={filters.duration}
                    onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="all">Qualquer duração</option>
                    <option value="short">Até 2h</option>
                    <option value="medium">2h - 4h</option>
                    <option value="long">Mais de 4h</option>
                  </select>
                </div>
              </div>

              {selectedServiceData && (
                <div className="mt-8 pt-8 border-t-2 border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Serviço Selecionado</h3>
                  <div className="bg-emerald-50 rounded-lg p-4">
                    <p className="font-semibold text-emerald-900">{selectedServiceData.name}</p>
                    <p className="text-sm text-emerald-700 mt-2">{selectedServiceData.duration_minutes} min</p>
                    <p className="text-2xl font-bold text-emerald-600 mt-2">€{selectedServiceData.price.toFixed(2)}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-8">
              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                    <Home size={20} />
                    Selecione o Serviço
                  </label>
                  <select
                    value={formData.service_id}
                    onChange={(e) => setFormData({ ...formData, service_id: e.target.value })}
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors"
                  >
                    <option value="">Escolha um serviço...</option>
                    {getFilteredServices().map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} - €{service.price.toFixed(2)} ({service.duration_minutes} min)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                      <Calendar size={20} />
                      Data
                    </label>
                    <input
                      type="date"
                      value={formData.booking_date}
                      onChange={(e) => setFormData({ ...formData, booking_date: e.target.value })}
                      min={today}
                      required
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                      <Clock size={20} />
                      Horário
                    </label>
                    <select
                      value={formData.booking_time}
                      onChange={(e) => setFormData({ ...formData, booking_time: e.target.value })}
                      required
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors"
                    >
                      {timeOptions.map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                    <MapPin size={20} />
                    Endereço Completo
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    rows={3}
                    placeholder="Rua, número, bairro, cidade..."
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                    <FileText size={20} />
                    Observações (Opcional)
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={4}
                    placeholder="Alguma informação adicional que devemos saber..."
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
                >
                  {loading ? 'Agendando...' : 'Confirmar Agendamento'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
