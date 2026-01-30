import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-text text-white pt-12 pb-6">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <h4 className="text-xl font-bold mb-4">ERNESTO AUTOMOTORES</h4>
          <p className="text-gray-400 text-sm">
            Empresa familiar dedicada a la venta de automotores seleccionados.
          </p>
        </div>
        <div>
          <h5 className="font-bold mb-4 text-primary">Navegación</h5>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="/vehiculos">Catálogo Completo</Link></li>
            <li><Link href="/nosotros">Quiénes Somos</Link></li>
            <li><Link href="/contacto">Sucursales</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-4 text-primary">Contacto</h5>
          <p className="text-sm text-gray-300 mb-2">Av. Triunvirato 1234, CABA</p>
          <p className="text-sm text-gray-300">Lun-Vie: 9:00 - 19:00</p>
        </div>
        <div>
          <h5 className="font-bold mb-4 text-primary">Legales CABA</h5>
          <div className="space-y-3 text-xs">
            <a
              href="https://buenosaires.gob.ar/defensa-consumidor"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:underline opacity-80"
            >
              Defensa y Protección al Consumidor: Para consultas y/o denuncias ingrese aquí
            </a>
            <Link href="/libro-de-quejas" className="block hover:underline opacity-80">
              Libro de Quejas Online
            </Link>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 pt-8 border-t border-gray-800">
        © {new Date().getFullYear()} Ernesto Automotores.
      </div>
    </footer>
  );
};