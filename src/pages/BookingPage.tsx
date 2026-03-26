import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { storageService } from '@/src/storageService';
import { VENUE_ID, EVENT_TYPES } from '@/src/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const bookingSchema = z.object({
  userName: z.string().min(2, 'Navn er påkrævet'),
  userEmail: z.string().email('Ugyldig email'),
  userPhone: z.string().min(8, 'Ugyldigt telefonnummer'),
  organization: z.string().optional(),
  eventType: z.string().min(1, 'Vælg venligst en type'),
  attendees: z.string().transform(Number).pipe(z.number().min(1).max(500)),
  startDate: z.string().min(1, 'Startdato er påkrævet'),
  endDate: z.string().min(1, 'Slutdato er påkrævet'),
  notes: z.string().optional(),
  terms: z.boolean().refine(v => v === true, 'Du skal acceptere vilkårene'),
});

export function BookingPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      terms: false,
    }
  });

  const onSubmit = (data: any) => {
    try {
      storageService.saveBooking({
        venueId: VENUE_ID,
        userName: data.userName,
        userEmail: data.userEmail,
        userPhone: data.userPhone,
        organization: data.organization,
        eventType: data.eventType,
        attendees: data.attendees,
        startDate: data.startDate,
        endDate: data.endDate,
        setupTimeMinutes: 60,
        cleanupTimeMinutes: 60,
        status: 'pending',
        notes: data.notes,
        totalPrice: 0, // Calculated by admin
      });
      toast.success('Din forespørgsel er sendt!', {
        description: 'Vi vender tilbage til dig hurtigst muligt.',
      });
      navigate('/');
    } catch (error) {
      toast.error('Der skete en fejl. Prøv igen senere.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-12"
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Book Hallen</h1>
          <p className="text-gray-500">Udfyld formularen nedenfor for at sende en bookingforespørgsel.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="userName">Fulde navn</Label>
              <Input id="userName" {...register('userName')} placeholder="Mads Mortensen" />
              {errors.userName && <p className="text-xs text-red-500">{errors.userName.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="userEmail">Email</Label>
              <Input id="userEmail" type="email" {...register('userEmail')} placeholder="mads@eksempel.dk" />
              {errors.userEmail && <p className="text-xs text-red-500">{errors.userEmail.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="userPhone">Telefon</Label>
              <Input id="userPhone" {...register('userPhone')} placeholder="+45 12 34 56 78" />
              {errors.userPhone && <p className="text-xs text-red-500">{errors.userPhone.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="organization">Organisation / Firma (valgfri)</Label>
              <Input id="organization" {...register('organization')} placeholder="EIF" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="eventType">Type arrangement</Label>
              <Select onValueChange={(v) => setValue('eventType', v as string)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vælg type" />
                </SelectTrigger>
                <SelectContent>
                  {EVENT_TYPES.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.eventType && <p className="text-xs text-red-500">{errors.eventType.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="attendees">Forventet antal deltagere</Label>
              <Input id="attendees" type="number" {...register('attendees')} placeholder="f.eks. 50" />
              {errors.attendees && <p className="text-xs text-red-500">{errors.attendees.message as string}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="startDate">Startdato & tid</Label>
              <Input id="startDate" type="datetime-local" {...register('startDate')} />
              {errors.startDate && <p className="text-xs text-red-500">{errors.startDate.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">Slutdato & tid</Label>
              <Input id="endDate" type="datetime-local" {...register('endDate')} />
              {errors.endDate && <p className="text-xs text-red-500">{errors.endDate.message as string}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Yderligere noter</Label>
            <textarea 
              id="notes" 
              {...register('notes')} 
              className="w-full min-h-[100px] rounded-md border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Har du særlige ønsker til opstilling eller udstyr?"
            />
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox 
              id="terms" 
              onCheckedChange={(checked) => setValue('terms', checked as boolean)}
            />
            <div className="grid gap-1.5 leading-none">
              <label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Jeg accepterer lejevilkår og privatlivspolitik
              </label>
              <p className="text-xs text-gray-500">
                Ved at indsende denne forespørgsel accepterer du at vi behandler dine data.
              </p>
            </div>
          </div>
          {errors.terms && <p className="text-xs text-red-500">{errors.terms.message as string}</p>}

          <Button type="submit" size="lg" className="w-full h-14 text-lg mt-4">
            Send forespørgsel
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
