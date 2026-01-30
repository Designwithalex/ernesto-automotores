import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { vehicles } from '@/data/mockData';
import { Car, Search, ShieldCheck, ThumbsUp, Users, Wrench } from 'lucide-react';

export default function HomePage() {
  const featuredVehicles = vehicles.filter(v => v.featured).slice(0, 3);

  return (
    <main>
      <section className="bg-primary/5 py-10 md:py-20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h1 className="text-3xl md:text-5xl font-bold text-text mb-4">
              Encontrá tu próximo auto en <span className="text-primary">Ernesto</span>
            </h1>
            <p className="text-text-muted text-lg">Calidad, confianza y trayectoria familiar.</p>
          </div>

          <div className="bg-surface p-6 rounded-card shadow-lg max-w-5xl mx-auto border border-border">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="col-span-full mb-4 flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                {['SUV', 'Sedan', 'Pick-up', 'Hatchback'].map(cat => (
                   <Link key={cat} href={`/vehiculos?tipo=${cat}`} className="flex items-center gap-2 px-4 py-2 bg-bg rounded-full text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors whitespace-nowrap">
                     <Car size={16} /> {cat}
                   </Link>
                ))}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-text-muted">Marca</label>
                <select className="w-full p-3 rounded-input border border-border bg-white focus:ring-2 focus:ring-primary outline-none">
                  <option>Todas</option>
                  <option>Toyota</option>
                  <option>Ford</option>
                  <option>Volkswagen</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-text-muted">Año Min</label>
                <input type="number" placeholder="2015" className="w-full p-3 rounded-input border border-border bg-white" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-text-muted">Modelo</label>
                <input type="text" placeholder="Ej. Corolla" className="w-full p-3 rounded-input border border-border bg-white" />
              </div>

              <Link href="/vehiculos" className="w-full">
                <Button className="w-full" icon={<Search size={18} />}>
                    Buscar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-text">Vehículos Destacados</h2>
            <Link href="/vehiculos" className="text-primary font-medium hover:underline">Ver todo →</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVehicles.map(v => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Garantía Escrita", text: "Vehículos chequeados" },
              { icon: Users, title: "Atención Familiar", text: "Trato directo" },
              { icon: Wrench, title: "Service Pre-entrega", text: "Todo al día" },
              { icon: ThumbsUp, title: "Mejor Toma", text: "Valoramos tu usado" },
            ].map((b, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full text-primary mb-4">
                  <b.icon size={32} />
                </div>
                <h3 className="font-bold text-lg text-text mb-1">{b.title}</h3>
                <p className="text-text-muted text-sm">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface border-t border-border">
        <div className="container mx-auto px-4 max-w-4xl">
           <div className="bg-primary rounded-card p-8 md:p-12 text-center text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Querés vender tu auto?</h2>
              <p className="mb-8 opacity-90">Te cotizamos al mejor precio del mercado en el acto.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <Link href="/contacto">
                    <button className="bg-white text-primary px-8 py-3 rounded-input font-bold hover:bg-gray-100 w-full sm:w-auto">Contactar Ventas</button>
                 </Link>
                 <Link href="/contacto">
                    <button className="border-2 border-white text-white px-8 py-3 rounded-input font-bold hover:bg-white/10 w-full sm:w-auto">Ver Sucursales</button>
                 </Link>
              </div>
           </div>
        </div>
      </section>
    </main>
  );
}