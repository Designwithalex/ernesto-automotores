import { Users, History, Award } from 'lucide-react';

export default function NosotrosPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold text-text mb-4">Sobre Nosotros</h1>
        <p className="text-xl text-text-muted">
          Tres generaciones dedicadas a la industria automotriz, brindando confianza y seguridad a las familias argentinas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
         <div className="bg-surface p-8 rounded-card border border-border text-center">
            <div className="inline-flex p-4 bg-primary/10 rounded-full text-primary mb-4">
                <History size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Trayectoria</h3>
            <p className="text-text-muted">Más de 40 años en el mercado de usados seleccionados.</p>
         </div>
         <div className="bg-surface p-8 rounded-card border border-border text-center">
            <div className="inline-flex p-4 bg-primary/10 rounded-full text-primary mb-4">
                <Users size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Familia</h3>
            <p className="text-text-muted">Atendido por sus propios dueños, garantizando un trato personalizado.</p>
         </div>
         <div className="bg-surface p-8 rounded-card border border-border text-center">
            <div className="inline-flex p-4 bg-primary/10 rounded-full text-primary mb-4">
                <Award size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Calidad</h3>
            <p className="text-text-muted">Todos nuestros vehículos pasan por un estricto control mecánico.</p>
         </div>
      </div>
    </div>
  );
}