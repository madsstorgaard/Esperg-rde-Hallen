import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-xl font-bold tracking-tight text-gray-900 mb-4 block">
              EIF <span className="text-gray-400 font-light">Booking</span>
            </Link>
            <p className="text-gray-500 max-w-sm leading-relaxed">
              Espergærde Idrætsforening tilbyder udlejning af Hallen til sport, 
              private fester, firmaarrangementer og meget mere. Professionelle 
              rammer i hjertet af Espergærde.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Genveje</h3>
            <ul className="space-y-2">
              <li><Link to="/hallen" className="text-gray-500 hover:text-gray-900 text-sm">Om Hallen</Link></li>
              <li><Link to="/kalender" className="text-gray-500 hover:text-gray-900 text-sm">Se ledige tider</Link></li>
              <li><Link to="/book" className="text-gray-500 hover:text-gray-900 text-sm">Book nu</Link></li>
              <li><Link to="/priser" className="text-gray-500 hover:text-gray-900 text-sm">Priser & Vilkår</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Kontakt</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Espergærde Idrætsforening</li>
              <li>Gymnasievej 5</li>
              <li>3060 Espergærde</li>
              <li>Email: kontakt@eif-booking.dk</li>
              <li>Tlf: +45 12 34 56 78</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Espergærde Idrætsforening. Alle rettigheder forbeholdes.
          </p>
          <div className="flex gap-6">
            <Link to="/faq" className="text-xs text-gray-400 hover:text-gray-600">FAQ</Link>
            <Link to="/privatliv" className="text-xs text-gray-400 hover:text-gray-600">Privatlivspolitik</Link>
            <Link to="/admin" className="text-xs text-gray-400 hover:text-gray-600">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
