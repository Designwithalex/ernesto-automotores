import Link from 'next/link';
import { formatCurrency } from '@/data/mockData';
import { Fuel, Gauge, Calendar } from 'lucide-react';

export const VehicleCard = ({ vehicle }) => {
  return (
    <div className="group bg-surface rounded-card shadow-sm border border-border overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
        <img
          src={vehicle.imagenes[0]}
          alt={`${vehicle.marca} ${vehicle.modelo}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-2 right-2">
           <span className="bg-surface/90 backdrop-blur-sm px-2 py-1 text-xs font-bold rounded text-text">
             {vehicle.año}
           </span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wide">{vehicle.marca}</span>
            <h3 className="text-lg font-bold text-text leading-tight truncate">
              {vehicle.modelo} <span className="font-normal text-text-muted">{vehicle.version}</span>
            </h3>
        </div>

        <div className="grid grid-cols-3 gap-2 py-3 border-b border-border mb-3">
          <div className="flex flex-col items-center text-center">
            <Gauge size={16} className="text-text-muted mb-1" />
            <span className="text-xs text-text-muted">{vehicle.kilometraje.toLocaleString()} km</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Fuel size={16} className="text-text-muted mb-1" />
            <span className="text-xs text-text-muted">{vehicle.combustible}</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Calendar size={16} className="text-text-muted mb-1" />
            <span className="text-xs text-text-muted">{vehicle.año}</span>
          </div>
        </div>

        <div className="mt-auto pt-2">
            <span className="text-xl font-bold text-primary">
                {vehicle.priceARS ? formatCurrency(vehicle.priceARS, 'ARS') : formatCurrency(vehicle.priceUSD, 'USD')}
            </span>
            {vehicle.priceARS && vehicle.priceUSD && (
               <div className="text-xs text-text-muted mt-1">o {formatCurrency(vehicle.priceUSD, 'USD')}</div>
            )}
        </div>

        <Link href={`/vehiculos/${vehicle.slug}`} className="mt-4 w-full block">
            <button className="w-full py-2 rounded-input border border-primary text-primary font-medium hover:bg-primary hover:text-white transition-colors">
                Ver detalles
            </button>
        </Link>
      </div>
    </div>
  );
};