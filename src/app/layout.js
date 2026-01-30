import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';

export const metadata = {
  title: 'Ernesto Automotores - Venta de Autos Seleccionados',
  description: 'Encontrá tu próximo auto en Ernesto Automotores. Calidad, confianza y trayectoria.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-bg text-text antialiased flex flex-col min-h-screen">
        <Header />
        <div className="flex-grow">
          {children}
        </div>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}