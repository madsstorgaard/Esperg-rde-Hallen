import React from 'react';
import { storageService } from '@/src/storageService';
import { Calendar as CalendarIcon, Users, CheckCircle2, Info, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function VenueDetail() {
  const venue = storageService.getVenue();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">{venue.name}</h1>
          <div className="flex items-center gap-4 text-gray-500">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Espergærde, DK</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> Op til {venue.capacity} personer</span>
          </div>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <Link to="/kalender" className="flex-1 md:flex-none">
            <Button variant="outline" className="w-full gap-2">
              <CalendarIcon className="w-4 h-4" /> Se ledige tider
            </Button>
          </Link>
          <Link to="/book" className="flex-1 md:flex-none">
            <Button className="w-full">Book nu</Button>
          </Link>
        </div>
      </div>

      {/* Image Gallery Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[500px]">
        <div className="md:col-span-2 rounded-2xl overflow-hidden bg-gray-100">
          <img src={venue.images[0]} alt="Hallen Main" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="grid grid-rows-2 gap-4">
          <div className="rounded-2xl overflow-hidden bg-gray-100">
            <img src={venue.images[1]} alt="Hallen Detail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="rounded-2xl overflow-hidden bg-gray-200 flex items-center justify-center text-gray-400">
            <span className="text-sm font-medium">+ Flere billeder</span>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 flex flex-col gap-12">
          <section>
            <h2 className="text-2xl font-semibold mb-6">Om lokalet</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              {venue.description}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">Faciliteter</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {venue.amenities.map((item) => (
                <div key={item} className="flex items-center gap-3 text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-blue-50 p-8 rounded-2xl border border-blue-100 flex gap-6">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <Info className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-2">Praktisk information</h3>
              <p className="text-blue-800/80 leading-relaxed">
                Leje af Hallen inkluderer adgang til omklædningsrum og køkken. 
                Vi forventer at lokalet efterlades i samme stand som modtaget, 
                medmindre slutrengøring er tilkøbt.
              </p>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-8">
          <Card className="border-gray-100 shadow-sm">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-6">Prisestimat</h3>
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Timepris</span>
                  <span className="font-semibold">{venue.basePrice} DKK</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Min. leje</span>
                  <span className="font-semibold">2 timer</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                  <span className="text-gray-900 font-medium">Fra</span>
                  <span className="text-2xl font-bold text-gray-900">1.000 DKK</span>
                </div>
              </div>
              <Link to="/book">
                <Button className="w-full h-12 text-base">Send forespørgsel</Button>
              </Link>
              <p className="text-center text-xs text-gray-400 mt-4">
                Endelig pris bekræftes af administrator
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-100 shadow-sm bg-gray-50">
            <CardContent className="p-8">
              <h3 className="text-lg font-semibold mb-4">Har du spørgsmål?</h3>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                Vores team sidder klar til at hjælpe dig med planlægningen af dit event.
              </p>
              <Link to="/kontakt">
                <Button variant="outline" className="w-full">Kontakt os</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
