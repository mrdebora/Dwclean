import { Clock, Euro } from 'lucide-react';
import { Service } from '../lib/supabase';

type ServiceCardProps = {
  service: Service;
  onSelect: (service: Service) => void;
};

export const ServiceCard = ({ service, onSelect }: ServiceCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6 border-2 border-transparent hover:border-emerald-500 cursor-pointer group"
         onClick={() => onSelect(service)}>
      <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
        {service.name}
      </h3>
      <p className="text-slate-600 mb-6 leading-relaxed">
        {service.description}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-600">
          <Clock size={20} />
          <span>{service.duration_minutes} min</span>
        </div>
        <div className="flex items-center gap-1 text-2xl font-bold text-emerald-600">
          <Euro size={24} />
          <span>{service.price.toFixed(2)}</span>
        </div>
      </div>
      <button className="w-full mt-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition-all">
        Selecionar
      </button>
    </div>
  );
};
