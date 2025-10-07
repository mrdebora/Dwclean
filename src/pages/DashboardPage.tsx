import { useEffect, useState } from 'react';
import { Booking, Service, supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Clock, MapPin, CheckCircle, XCircle, AlertCircle, Loader } from 'lucide-react';

type DashboardPageProps = {
  onNavigateToBooking: () => void;
};

type BookingWithService = Booking & {
  service: Service;
};

export const DashboardPage = ({ onNavigateToBooking }: DashboardPageProps) => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingWithService[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  const loadBookings = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          service:services(*)
        `)
        .eq('customer_id', user.id)
        .order('booking_date', { ascending: false });

      if (error) throw error;
      setBookings(data as any || []);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingId: string) => {
    if (!confirm('Tem certeza que deseja cancelar este agendamento?')) return;

    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: 'cancelled' })
        .eq('id', bookingId);

      if (error) throw error;
      loadBookings();
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('Erro ao cancelar agendamento');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <AlertCircle className="text-amber-500" size={24} />;
      case 'confirmed':
        return <CheckCircle className="text-blue-500" size={24} />;
      case 'completed':
        return <CheckCircle className="text-emerald-500" size={24} />;
      case 'cancelled':
        return <XCircle className="text-red-500" size={24} />;
      default:
        return <Loader className="text-slate-500" size={24} />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pendente';
      case 'confirmed':
        return 'Confirmado';
      case 'completed':
        return 'Concluído';
      case 'cancelled':
        return 'Cancelado';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const filteredBookings = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter);

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-emerald-500 mb-4"></div>
          <p className="text-xl text-slate-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Meu Dashboard</h1>
          <p className="text-xl text-slate-600">Gerencie seus agendamentos de limpeza</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-slate-500">
            <p className="text-sm font-semibold text-slate-600 mb-2">Total</p>
            <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-amber-500">
            <p className="text-sm font-semibold text-slate-600 mb-2">Pendentes</p>
            <p className="text-3xl font-bold text-amber-600">{stats.pending}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-sm font-semibold text-slate-600 mb-2">Confirmados</p>
            <p className="text-3xl font-bold text-blue-600">{stats.confirmed}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-emerald-500">
            <p className="text-sm font-semibold text-slate-600 mb-2">Concluídos</p>
            <p className="text-3xl font-bold text-emerald-600">{stats.completed}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'pending'
                  ? 'bg-amber-500 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Pendentes
            </button>
            <button
              onClick={() => setFilter('confirmed')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'confirmed'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Confirmados
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'completed'
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Concluídos
            </button>
            <button
              onClick={() => setFilter('cancelled')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'cancelled'
                  ? 'bg-red-500 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Cancelados
            </button>
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="text-slate-400 mb-6">
              <Calendar size={64} className="mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              {filter === 'all' ? 'Nenhum agendamento ainda' : `Nenhum agendamento ${getStatusText(filter).toLowerCase()}`}
            </h3>
            <p className="text-slate-600 mb-8">
              {filter === 'all'
                ? 'Comece agendando seu primeiro serviço de limpeza'
                : `Você não possui agendamentos com status "${getStatusText(filter).toLowerCase()}"`
              }
            </p>
            <button
              onClick={onNavigateToBooking}
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
            >
              Agendar Serviço
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(booking.status)}
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">{booking.service.name}</h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border-2 mt-2 ${getStatusColor(booking.status)}`}>
                          {getStatusText(booking.status)}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-emerald-600">€{booking.service.price.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-3 text-slate-600">
                      <Calendar size={20} />
                      <span className="font-medium">{new Date(booking.booking_date).toLocaleDateString('pt-PT', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <Clock size={20} />
                      <span className="font-medium">{booking.booking_time}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-slate-600 mb-4">
                    <MapPin size={20} className="mt-1 flex-shrink-0" />
                    <span className="font-medium">{booking.address}</span>
                  </div>

                  {booking.notes && (
                    <div className="bg-slate-50 rounded-lg p-4 mb-4">
                      <p className="text-sm font-semibold text-slate-700 mb-1">Observações:</p>
                      <p className="text-slate-600">{booking.notes}</p>
                    </div>
                  )}

                  {booking.status === 'pending' && (
                    <div className="flex gap-3 pt-4 border-t-2 border-slate-100">
                      <button
                        onClick={() => cancelBooking(booking.id)}
                        className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all"
                      >
                        Cancelar Agendamento
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
