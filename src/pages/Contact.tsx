import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Tak for din besked!', {
      description: 'Vi vender tilbage til dig hurtigst muligt.',
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-2 gap-24">
      <div className="flex flex-col gap-12">
        <div>
          <h1 className="text-4xl font-bold mb-6">Kontakt os</h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            Har du spørgsmål til din booking, eller ønsker du en fremvisning af Hallen? 
            Vi sidder klar til at hjælpe dig.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-gray-900" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
              <p className="text-gray-500">kontakt@eif-booking.dk</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-gray-900" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Telefon</h3>
              <p className="text-gray-500">+45 12 34 56 78</p>
              <p className="text-xs text-gray-400 mt-1">Man-fre: 09:00 - 15:00</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-gray-900" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Adresse</h3>
              <p className="text-gray-500">Gymnasievej 5, 3060 Espergærde</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Navn</Label>
              <Input id="name" required placeholder="Dit navn" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required placeholder="din@email.dk" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Emne</Label>
            <Input id="subject" required placeholder="Hvad drejer det sig om?" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Besked</Label>
            <textarea 
              id="message" 
              required
              className="w-full min-h-[150px] rounded-md border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Skriv din besked her..."
            />
          </div>
          <Button type="submit" size="lg" className="w-full h-14 text-lg">
            Send besked
          </Button>
        </form>
      </div>
    </div>
  );
}
