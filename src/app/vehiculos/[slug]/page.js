import Link from 'next/link';
import { vehicles, formatCurrency } from '@/data/mockData';
import { Button } from '@/components/ui/Button';
import { AccordionItem } from '@/components/ui/Accordion';
import { Check, MessageCircle, ArrowLeft } from 'lucide-react';

export default function VehicleDetail({ params }) {
  const vehicle = vehicles.find(v => v.slug === params.slug) || vehicles[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/vehiculos" className="flex items-center gap-2 text-text-muted hover:text-primary mb-6 transition-colors">
        <ArrowLeft size={16} /> Volver al listado
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <div className="aspect-[4/3] bg-gray-200 rounded-card overflow-hidden mb-4 relative shadow-sm">
            <img src={vehicle.imagenes[0]} className="w-full h-full object-cover" alt="Main" />
             <div className="absolute top-4 left-4">
                 <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                    {vehicle.tipo}
                 </span>
             </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1,2,3,4].map(i => (
               <div key={i} className="aspect-square bg-gray-100 rounded-input cursor-pointer hover:ring-2 hover:ring-primary overflow-hidden">
                   <img src={vehicle.imagenes[0]} className="w-full h-full object-cover opacity-70 hover:opacity-100" />
               </div>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-black text-text mb-2">{vehicle.marca} {vehicle.modelo}</h1>
          <p className="text-xl text-text-muted mb-6">{vehicle.version}</p>

          <div className="bg-surface p-6 rounded-card mb-8 border border-border shadow-sm">
             <p className="text-sm text-text-muted mb-1 font-medium">Precio Contado</p>
             <div className="flex items-baseline gap-3 flex-wrap">
                {vehicle.priceARS && <span className="text-3xl font-bold text-primary">{formatCurrency(vehicle.priceARS, 'ARS')}</span>}
                {vehicle.priceUSD && <span className="text-2xl font-semibold text-text-muted">{formatCurrency(vehicle.priceUSD, 'USD')}</span>}
             </div>

             <div className="mt-6 flex flex-col gap-3">
                <a
                    href={`https://wa.me/549110000?text=Hola, me interesa el ${vehicle.marca} ${vehicle.modelo}`}
                    target="_blank"
                    className="w-full"
                >
                    <Button className="w-full" icon={<MessageCircle size={18} />}>
                        Consultar por WhatsApp
                    </Button>
                </a>
                <p className="text-xs text-center text-text-muted">Respuesta promedio: 10 minutos</p>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
             <div className="p-3 border border-border rounded-input bg-surface">
                <span className="block text-xs text-text-muted font-medium uppercase">Año</span>
                <span className="font-bold text-text">{vehicle.año}</span>
             </div>
             <div className="p-3 border border-border rounded-input bg-surface">
                <span className="block text-xs text-text-muted font-medium uppercase">Kms</span>
                <span className="font-bold text-text">{vehicle.kilometraje.toLocaleString()}</span>
             </div>
             <div className="p-3 border border-border rounded-input bg-surface">
                <span className="block text-xs text-text-muted font-medium uppercase">Motor</span>
                <span className="font-bold text-text">{vehicle.motor}</span>
             </div>
             <div className="p-3 border border-border rounded-input bg-surface">
                <span className="block text-xs text-text-muted font-medium uppercase">Transmisión</span>
                <span className="font-bold text-text">{vehicle.transmision}</span>
             </div>
          </div>

          <div className="border-t border-border">
            <AccordionItem title="Descripción" defaultOpen={true}>
              <p className="text-sm">{vehicle.descripcion}</p>
              <p className="mt-2 text-sm font-medium text-primary">Unidad disponible en sucursal {vehicle.sucursal}. Documentación garantizada.</p>
            </AccordionItem>
            <AccordionItem title="Ficha Técnica">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Check size={14} className="text-primary"/> Dirección Asistida</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-primary"/> Frenos ABS</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-primary"/> Airbags Frontales</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-primary"/> Cierre centralizado</li>
              </ul>
            </AccordionItem>
          </div>
        </div>
      </div>
    </div>
  );
}