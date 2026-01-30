'use client';
import { Button } from '@/components/ui/Button';

export default function LibroQuejasPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Formulario enviado. Recibirá su Nro de Ticket por email.");
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-3xl font-bold text-text mb-2">Libro de Quejas Online</h1>
      <p className="text-text-muted mb-8">
        Conforme a la legislación vigente de la CABA, ponemos a disposición este canal oficial.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6 bg-surface p-6 md:p-8 rounded-card border border-border shadow-sm">

        <div>
          <label className="block text-sm font-bold text-text mb-2">Tipo de presentación *</label>
          <div className="grid grid-cols-2 gap-4">
             {['Queja', 'Reclamo', 'Sugerencia', 'Agradecimiento'].map(type => (
               <label key={type} className="flex items-center gap-2 border border-border p-3 rounded-input cursor-pointer hover:bg-bg transition-colors">
                 <input type="radio" name="tipo" value={type} className="accent-primary w-4 h-4" required />
                 <span className="text-sm font-medium">{type}</span>
               </label>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Nombre y Apellido *</label>
            <input type="text" required className="w-full p-3 rounded-input border border-border focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">DNI (Opcional)</label>
            <input type="text" className="w-full p-3 rounded-input border border-border focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-semibold mb-1">Email *</label>
                <input type="email" required className="w-full p-3 rounded-input border border-border focus:ring-2 focus:ring-primary outline-none" />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-1">Teléfono *</label>
                <input type="tel" required className="w-full p-3 rounded-input border border-border focus:ring-2 focus:ring-primary outline-none" />
            </div>
        </div>

        <div>
            <label className="block text-sm font-semibold mb-1">Sucursal relacionada (Opcional)</label>
            <select className="w-full p-3 rounded-input border border-border bg-white">
                <option value="">Seleccione...</option>
                <option value="Urquiza">Villa Urquiza</option>
                <option value="Devoto">Devoto</option>
            </select>
        </div>

        <div>
            <label className="block text-sm font-semibold mb-1">Mensaje detallado *</label>
            <textarea rows="5" required className="w-full p-3 rounded-input border border-border focus:ring-2 focus:ring-primary outline-none resize-none"></textarea>
        </div>

        <div className="flex items-start gap-3">
            <input type="checkbox" id="consent" required className="mt-1 accent-primary w-4 h-4" />
            <label htmlFor="consent" className="text-sm text-text-muted cursor-pointer">
                Declaro que los datos ingresados son verídicos. Acepto ser contactado por la empresa para la resolución de este ticket.
            </label>
        </div>

        <Button type="submit" className="w-full">Enviar Formulario</Button>
      </form>
    </div>
  );
}