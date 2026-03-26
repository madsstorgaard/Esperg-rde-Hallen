import React from 'react';
import { CalendarView } from '@/src/components/CalendarView';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export function CalendarPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col gap-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <h1 className="text-4xl font-bold mb-4">Kalender</h1>
          <p className="text-gray-500">Se hvornår Hallen er ledig og planlæg dit næste event.</p>
        </div>
        <Link to="/book">
          <Button size="lg">Book en ledig tid</Button>
        </Link>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <CalendarView />
      </div>

      <div className="bg-amber-50 p-8 rounded-2xl border border-amber-100 flex flex-col md:flex-row gap-8 items-center justify-between">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-amber-900">Fandt du ikke en ledig tid?</h3>
          <p className="text-amber-800/80">
            Nogle gange har vi aflysninger der ikke er opdateret endnu. 
            Kontakt os direkte for at høre om mulighederne.
          </p>
        </div>
        <Link to="/kontakt">
          <Button variant="outline" className="border-amber-200 text-amber-900 hover:bg-amber-100">Kontakt os</Button>
        </Link>
      </div>
    </div>
  );
}
