import React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday, parseISO } from 'date-fns';
import { da } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { storageService } from '@/src/storageService';
import { Booking, AvailabilityBlock } from '@/src/types';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function CalendarView() {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());
  const [bookings, setBookings] = React.useState<Booking[]>([]);
  const [blocks, setBlocks] = React.useState<AvailabilityBlock[]>([]);

  React.useEffect(() => {
    setBookings(storageService.getBookings());
    setBlocks(storageService.getBlocks());
  }, []);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getDayStatus = (day: Date) => {
    const dayBookings = bookings.filter(b => 
      (b.status === 'confirmed' || b.status === 'approved') && 
      isSameDay(parseISO(b.startDate), day)
    );
    const dayBlocks = blocks.filter(b => isSameDay(parseISO(b.startDate), day));
    const pendingBookings = bookings.filter(b => b.status === 'pending' && isSameDay(parseISO(b.startDate), day));

    if (dayBlocks.length > 0) return { type: 'blocked', label: 'Optaget (Vedligehold)', color: 'bg-gray-200 text-gray-500' };
    if (dayBookings.length > 0) return { type: 'booked', label: 'Optaget', color: 'bg-red-50 text-red-600 border-red-100' };
    if (pendingBookings.length > 0) return { type: 'pending', label: 'Forespørgsel under behandling', color: 'bg-amber-50 text-amber-600 border-amber-100' };
    return { type: 'available', label: 'Ledig', color: 'bg-green-50 text-green-600 border-green-100' };
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold capitalize">
          {format(currentMonth, 'MMMM yyyy', { locale: da })}
        </h2>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-gray-100 border border-gray-100 rounded-xl overflow-hidden">
        {['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn'].map(day => (
          <div key={day} className="bg-gray-50 p-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            {day}
          </div>
        ))}
        {days.map((day, idx) => {
          const status = getDayStatus(day);
          return (
            <div 
              key={day.toString()} 
              className={`bg-white min-h-[120px] p-4 flex flex-col gap-2 transition-colors hover:bg-gray-50 ${
                !isSameMonth(day, monthStart) ? 'opacity-30' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <span className={`text-sm font-medium ${isToday(day) ? 'bg-gray-900 text-white w-7 h-7 flex items-center justify-center rounded-full' : 'text-gray-900'}`}>
                  {format(day, 'd')}
                </span>
              </div>
              <div className={`mt-auto p-2 rounded-lg border text-[10px] font-medium leading-tight ${status.color}`}>
                {status.label}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-6 p-6 bg-gray-50 rounded-xl border border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-3 h-3 rounded-full bg-green-500" /> Ledig
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-3 h-3 rounded-full bg-red-500" /> Optaget
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-3 h-3 rounded-full bg-amber-500" /> Forespørgsel
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-3 h-3 rounded-full bg-gray-400" /> Vedligehold
        </div>
      </div>
    </div>
  );
}
