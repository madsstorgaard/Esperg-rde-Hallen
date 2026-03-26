import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export function Prices() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col gap-24">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Priser & Vilkår</h1>
        <p className="text-gray-500 text-lg">
          Vi tilbyder gennemsigtige priser tilpasset dit behov. 
          Alle priser er vejledende og bekræftes ved booking.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">Timeleje</h2>
            <p className="text-gray-500">Ideelt til sport og korte møder</p>
          </div>
          <div className="text-5xl font-bold">500 DKK <span className="text-lg font-normal text-gray-400">/ time</span></div>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3 text-gray-600">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Min. 2 timers leje
            </li>
            <li className="flex items-center gap-3 text-gray-600">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Adgang til omklædning
            </li>
            <li className="flex items-center gap-3 text-gray-600">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Standard oprydning inkluderet
            </li>
          </ul>
          <Link to="/book">
            <Button className="w-full h-12">Book nu</Button>
          </Link>
        </div>

        <div className="bg-gray-900 text-white p-10 rounded-3xl shadow-xl flex flex-col gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="bg-white/10 backdrop-blur-md text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">Populær</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Dagsleje (Fest/Event)</h2>
            <p className="text-gray-400">Perfekt til konfirmationer og bryllupper</p>
          </div>
          <div className="text-5xl font-bold">4.500 DKK <span className="text-lg font-normal text-gray-500">/ dag</span></div>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3 text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Adgang fra kl. 08:00 - 02:00
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Inkl. borde & stole
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Adgang til industrikøkken
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Mulighed for tilkøb af rengøring
            </li>
          </ul>
          <Link to="/book">
            <Button variant="secondary" className="w-full h-12 bg-white text-gray-900 hover:bg-gray-100">Book nu</Button>
          </Link>
        </div>
      </div>

      <section className="bg-gray-50 p-12 rounded-3xl border border-gray-100">
        <h2 className="text-2xl font-bold mb-8">Lejevilkår</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-semibold mb-2">Betaling</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Betaling sker via faktura senest 14 dage før lejeperiodens start. 
                Ved dagsleje opkræves et depositum på 1.500 DKK ved bekræftelse.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Aflysning</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Aflysning kan ske gebyrfrit op til 30 dage før. 
                Ved aflysning senere end 14 dage før opkræves 50% af lejen.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-semibold mb-2">Ansvar</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Lejer er ansvarlig for eventuelle skader på inventar og bygning. 
                Hallen skal efterlades i ryddelig stand.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Ordensregler</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Rygning er strengt forbudt indendørs. Musik skal dæmpes efter kl. 00:00 
                af hensyn til naboer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
