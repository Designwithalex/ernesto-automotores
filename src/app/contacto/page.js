import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactoPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-text mb-8 text-center">Contacto</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
            <div className="bg-surface p-8 rounded-card border border-border shadow-sm">
                <h2 className="text-2xl font-bold text-primary mb-6">Nuestras Sucursales</h2>
                <div className="space-y-6">
                    <div className="flex gap-4">
                        <MapPin className="text-primary flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-text">Sucursal Villa Urquiza</h3>
                            <p className="text-text-muted">Av. Triunvirato 4000, CABA</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <MapPin className="text-primary flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-text">Sucursal Devoto</h3>
                            <p className="text-text-muted">Av. San Martín 6500, CABA</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-surface p-8 rounded-card border border-border shadow-sm">
                 <h3 className="font-bold text-text mb-4">Información de Contacto</h3>
                 <ul className="space-y-4">
                    <li className="flex items-center gap-3 text-text-muted">
                        <Phone size={20} className="text-primary"/> 11 4567 8900
                    </li>
                    <li className="flex items-center gap-3 text-text-muted">
                        <Mail size={20} className="text-primary"/> ventas@ernestoautomotores.com
                    </li>
                    <li className="flex items-center gap-3 text-text-muted">
                        <Clock size={20} className="text-primary"/> Lun a Vie 9:00 - 19:00 | Sáb 9:30 - 13:00
                    </li>
                 </ul>
            </div>
        </div>

        <div className="bg-surface p-8 rounded-card border border-border shadow-lg">
            <h2 className="text-2xl font-bold text-text mb-6">Envianos un mensaje</h2>
            <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Nombre" className="w-full p-3 rounded-input border border-border" />
                    <input type="text" placeholder="Apellido" className="w-full p-3 rounded-input border border-border" />
                </div>
                <input type="email" placeholder="Email" className="w-full p-3 rounded-input border border-border" />
                <input type="tel" placeholder="Teléfono" className="w-full p-3 rounded-input border border-border" />
                <textarea rows="4" placeholder="Consulta" className="w-full p-3 rounded-input border border-border resize-none"></textarea>
                <Button className="w-full">Enviar Mensaje</Button>
            </form>
        </div>
      </div>
    </div>
  );
}