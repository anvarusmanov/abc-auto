import Link from 'next/link';
import { Phone, MapPin, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
        <div className="space-y-3">
          <div className="text-xl font-black text-white">
            ABC <span className="text-[#CA0100]">AUTO</span>
          </div>
          <p className="text-gray-500 leading-relaxed">
            © 2026 Автосалон «ABC AUTO». Официальный дилер новых автомобилей и авто с пробегом в Москве.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 text-white font-bold">
            <span className="text-[#CA0100]">Я</span> Яндекс Рейтинг: 5.0
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-white font-bold uppercase tracking-wider mb-3">Каталог авто</p>
          <div className="flex flex-col gap-1.5">
            <Link href="/catalog?brand=Kia" className="hover:text-white transition">Kia</Link>
            <Link href="/catalog?brand=Hyundai" className="hover:text-white transition">Hyundai</Link>
            <Link href="/catalog?brand=Toyota" className="hover:text-white transition">Toyota</Link>
            <Link href="/catalog?brand=Skoda" className="hover:text-white transition">Skoda</Link>
            <Link href="/catalog?brand=BMW" className="hover:text-white transition">BMW и Mercedes-Benz</Link>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-white font-bold uppercase tracking-wider mb-3">Услуги автосалона</p>
          <div className="flex flex-col gap-1.5">
            <Link href="/#credit" className="hover:text-white transition">Автокредит от 4.9%</Link>
            <Link href="/#promo" className="hover:text-white transition">Программа Trade-in</Link>
            <Link href="/catalog?used=true" className="hover:text-white transition">Автомобили с пробегом</Link>
            <Link href="/favorites" className="hover:text-white transition">Избранные авто</Link>
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="text-white font-bold uppercase tracking-wider mb-3">Контакты</p>
          <a href="tel:+78005519431" className="text-base font-extrabold text-white block hover:text-[#CA0100]">
            +7 (800) 551-94-31
          </a>
          <p className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#CA0100]" /> Ежедневно с 08:00 до 21:00
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#CA0100]" /> Москва, 38КМ МКАД, 6Бс1
          </p>
        </div>
      </div>
    </footer>
  );
}
    