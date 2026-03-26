import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Users, ShieldCheck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
            alt="Hallen"
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              Plads til sport, <br />
              <span className="text-gray-300 italic font-serif">fest og fællesskab</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              Book Hallen i Espergærde Idrætsforening til dit næste arrangement. 
              Vi tilbyder moderne faciliteter med plads til op til 500 personer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/book">
                <Button size="lg" className="w-full sm:w-auto text-base px-8 h-14">
                  Book Hallen nu
                </Button>
              </Link>
              <Link to="/kalender">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 h-14 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20">
                  Se ledige tider
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
              <Users className="w-6 h-6 text-gray-900" />
            </div>
            <h3 className="text-xl font-semibold">Plads til alle</h3>
            <p className="text-gray-500 leading-relaxed">
              Med en kapacitet på op til 500 personer er Hallen ideel til både små sportshold og store firmafester.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
              <Clock className="w-6 h-6 text-gray-900" />
            </div>
            <h3 className="text-xl font-semibold">Fleksibel booking</h3>
            <p className="text-gray-500 leading-relaxed">
              Book fra få timer til flere dage. Vi tilbyder fleksible løsninger der passer til dine behov.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
              <ShieldCheck className="w-6 h-6 text-gray-900" />
            </div>
            <h3 className="text-xl font-semibold">Tryghed & Service</h3>
            <p className="text-gray-500 leading-relaxed">
              Vores administratorer sikrer en professionel proces fra forespørgsel til afvikling.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Klar til at planlægge dit event?</h2>
          <p className="text-gray-500 mb-10 max-w-2xl mx-auto">
            Tjek vores kalender for ledige tider eller kontakt os for en uforpligtende snak om dine muligheder i Hallen.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/book">
              <Button size="lg" className="gap-2">
                Start booking <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
