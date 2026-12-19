"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Gift,
  ShieldCheck,
  Percent,
  Sparkles,
  CheckCircle2,
  X,
} from "lucide-react";
import { saveBookingRecord } from "@/entities/car";

interface Offer {
  id: string;
  badge: string;
  title: string;
  discount: string;
  description: string;
  perks: string[];
}

const OFFERS: Offer[] = [
  {
    id: "1",
    badge: "Хит продаж",
    title: "Госпрограмма «Семейный автомобиль»",
    discount: "Выгода 20%",
    description:
      "Специальная субсидия от государства при покупке нового автомобиля с ПТС в кредит.",
    perks: [
      "Скидка 20% от стоимости авто",
      "Ставка от 4.9% годовых",
      "Одобрение по 2 документам",
    ],
  },
  {
    id: "2",
    badge: "Trade-in",
    title: "Обмен старого авто с максимальной выгодой",
    discount: "До 250 000 ₽",
    description:
      "Примем ваш автомобиль любого года и марки в счёт первого взноса за 1 час.",
    perks: [
      "Бесплатная оценка и диагностика",
      "Дополнительная скидка 250 000 ₽",
      "Юридическая чистота сделки",
    ],
  },
  {
    id: "3",
    badge: "Подарки",
    title: "Зимний пакет: КАСКО + Резина в подарок",
    discount: "Подарок на 120 000 ₽",
    description:
      "При покупке любого кроссовера или седана в наличии до конца декабря.",
    perks: [
      "Комплект зимней шипованной резины",
      "Полис КАСКО на 1 год",
      "Защита картера и коврики",
    ],
  },
  {
    id: "4",
    badge: "Для такси и бизнеса",
    title: "Такси в кредит без первоначального взноса",
    discount: "0 ₽ взнос",
    description:
      "Быстрый старт работы: оклейка по ГОСТу, лицензия и страховка в день обращения.",
    perks: [
      "Платёж от 18 900 ₽ / мес",
      "Выдача авто в день заявки",
      "Помощь с оформлением лицензии",
    ],
  },
];

export function OffersView() {
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [phone, setPhone] = useState("");

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOffer || !phone.trim()) return;
    saveBookingRecord({
      type: "Спецпредложение",
      title: selectedOffer.title,
      details: `Закреплено за номером ${phone}`,
      priceText: selectedOffer.discount,
    });
    alert(
      `Акция «${selectedOffer.title}» закреплена за номером ${phone}! Менеджер свяжется с вами в течение 5 минут.`,
    );
    setSelectedOffer(null);
    setPhone("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Баннер */}
      <div className="rounded-3xl bg-gradient-to-r from-[#1C1C1C] via-gray-900 to-[#CA0100] text-white p-8 sm:p-10 space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-extrabold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-red-300" /> Актуально в декабре
          2026
        </span>
        <h1 className="text-3xl sm:text-4xl font-black">
          Спецпредложения и акции ABC AUTO
        </h1>
        <p className="text-sm text-gray-200 max-w-2xl">
          Суммируйте выгоду по программе Trade-in, госсубсидии и подаркам от
          автосалона при бронировании онлайн.
        </p>
      </div>

      {/* Сетка акций */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {OFFERS.map((offer) => (
          <div
            key={offer.id}
            className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-2xs hover:shadow-xl transition flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg bg-red-50 text-[#CA0100] text-xs font-extrabold uppercase">
                  {offer.badge}
                </span>
                <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-extrabold">
                  {offer.discount}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-black text-gray-900">
                  {offer.title}
                </h2>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                  {offer.description}
                </p>
              </div>

              <ul className="space-y-2 pt-2 border-t border-gray-100">
                {offer.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-xs font-bold text-gray-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#CA0100] shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setSelectedOffer(offer)}
                className="py-3 px-4 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition"
              >
                Закрепить скидку
              </button>
              <Link
                href="/catalog"
                className="py-3 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-extrabold uppercase tracking-wider text-center transition"
              >
                Выбрать авто
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Модалка закрепления акции */}
      {selectedOffer && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-gray-900">
                Активация спецпредложения
              </h3>
              <button
                type="button"
                onClick={() => setSelectedOffer(null)}
                className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-gray-50 space-y-1">
              <p className="text-sm font-extrabold text-gray-900">
                {selectedOffer.title}
              </p>
              <p className="text-base font-black text-[#CA0100]">
                {selectedOffer.discount}
              </p>
            </div>

            <form onSubmit={handleActivate} className="space-y-3">
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (999) 123-45-67 *"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition"
              >
                Получить промокод на скидку
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
