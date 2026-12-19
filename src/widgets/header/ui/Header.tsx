"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Heart, BarChart2, Search, MapPin, Clock, X, User } from 'lucide-react';
import { useCarStore } from "@/entities/car";

export function Header() {
  const { favorites, compare } = useCarStore();
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");

  const handleCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    alert(
      `Спасибо, ${name || "клиент"}! Менеджер автосалона ABC Auto перезвонит на ${phone} через 2 минуты.`,
    );
    setIsCallbackOpen(false);
    setPhone("");
    setName("");
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-2xs">
        <div className="bg-[#F4F5F6] text-[11px] text-gray-500 border-b border-gray-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#CA0100]" />
              Россия, Москва, 38КМ МКАД, 6Бс1
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#CA0100]" />
              Время работы: c 08:00 до 21:00
            </span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-black text-base border-2 border-[#CA0100]">
                A
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-gray-900 block leading-none">
                  ABC <span className="text-[#CA0100]">AUTO</span>
                </span>
                <span className="text-[10px] font-semibold text-gray-400">
                  Официальный дилер
                </span>
              </div>
            </Link>

            <span className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#CA0100] text-xs font-bold">
              10 лет превосходим ваши ожидания
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block text-right">
              <a
                href="tel:+78005519431"
                className="text-base font-extrabold text-gray-900 hover:text-[#CA0100] flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4 text-[#CA0100]" />
                +7 (800) 551-94-31
              </a>
              <span className="text-[11px] text-gray-400 block">
                +7 (495) 292-18-67
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsCallbackOpen(true)}
              className="px-4 py-2.5 rounded-lg bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider transition cursor-pointer"
            >
              Обратный звонок
            </button>
          </div>
        </div>

        <div className="border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-11 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-gray-800">
            <nav className="flex items-center gap-6 overflow-x-auto">
              <Link
                href="/catalog"
                className="hover:text-[#CA0100] transition shrink-0"
              >
                Каталог авто
              </Link>
              <Link
                href="/catalog?used=true"
                className="hover:text-[#CA0100] transition shrink-0"
              >
                Авто с пробегом
              </Link>
              <Link
                href="/credit"
                className="hover:text-[#CA0100] transition shrink-0"
              >
                Кредит и рассрочка
              </Link>
              <Link
                href="/offers"
                className="hidden sm:inline hover:text-[#CA0100] transition shrink-0"
              >
                Спецпредложения
              </Link>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/favorites"
                className="relative p-1.5 text-gray-600 hover:text-[#CA0100] transition"
              >
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#CA0100] text-white text-[10px] font-bold flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <Link
                href="/profile"
                aria-label="Личный кабинет"
                className="p-1.5 text-gray-600 hover:text-[#CA0100] transition"
              >
                <User className="w-5 h-5" />
              </Link>

              <Link
                href="/compare"
                className="relative p-1.5 text-gray-600 hover:text-[#CA0100] transition"
              >
                <BarChart2 className="w-5 h-5" />
                {compare.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gray-900 text-white text-[10px] font-bold flex items-center justify-center">
                    {compare.length}
                  </span>
                )}
              </Link>

              <Link
                href="/catalog"
                className="p-1.5 text-gray-600 hover:text-[#CA0100] transition"
              >
                <Search className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </header>
      {isCallbackOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-gray-900">
                Заказать обратный звонок
              </h3>
              <button
                type="button"
                onClick={() => setIsCallbackOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500">
              Оставьте ваш номер — менеджер автосалона ABC Auto подберёт авто и
              рассчитает скидку по Trade-in.
            </p>
            <form onSubmit={handleCallback} className="space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше имя"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (___) ___-__-__ *"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider transition cursor-pointer"
              >
                Жду звонка
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
