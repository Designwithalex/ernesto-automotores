import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { vehicles } from '@/data/mockData';
import { Filter } from 'lucide-react';

export default function VehiculosPage({ searchParams }) {
  // Filtro simple (MVP)
  let filteredVehicles = vehicles;
  if (searchParams?.tipo) {
    filteredVehicles = vehicles.filter(v => v.tipo.toLowerCase() === searchParams.tipo.toLowerCase());
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text">Nuestros Vehículos</h1>
          <p className="text-text-muted">Encontrá el auto que estás buscando ({filteredVehicles.length} resultados)</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-input bg-surface hover:bg-bg">
            <Filter size={18} /> Filtrar
        </button>
      </div>

      {filteredVehicles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map(v => (
            <VehicleCard key={v.id} vehicle={v} />
            ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-surface rounded-card border border-border">
            <p className="text-text-muted">No se encontraron vehículos con esos criterios.</p>
        </div>
      )}
    </div>
  );
}