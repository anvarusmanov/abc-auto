"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  BarChart2,
  ShieldCheck,
  Gift,
  CheckCircle2,
  Gauge,
  Fuel,
  Settings,
  X,
} from "lucide-react";
import { CARS_DATA, useCarStore, saveBookingRecord } from '@/entities/car'

const TRIMS = [
  {
    name: "Comfort",
    extraPrice: 0,
    features: 'Кондиционер, мультимедиа 8", подогрев сидений',
  },
  {
    name: "Luxe",
    extraPrice: 140000,
    features: "Климат-контроль, камера заднего вида, круиз-контроль",
  },
  {
    name: "Prestige",
    extraPrice: 290000,
    features: "Кожаный салон, LED-оптика, бесключевой доступ",
  },
];

const COLORS = [
  { name: "Белый перламутр", hex: "#F8FAFC" },
  { name: "Чёрный металлик", hex: "#111827" },
  { name: "Красный кармин", hex: "#CA0100" },
  { name: "Серебристый титан", hex: "#94A3B8" },
];


export function CarDetailView({ carId }: { carId: string }) {
  const car = CARS_DATA.find((c) => c.id === carId);
  const { favorites, compare, toggleFavorite, toggleCompare } = useCarStore();

  const [selectedTrim, setSelectedTrim] = useState(TRIMS[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [phone, setPhone] = useState("");

  if (!car) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-xl font-black text-gray-900">
          Автомобиль не найден
        </h1>
        <Link
          href="/catalog"
          className="inline-block px-5 py-2.5 rounded-xl bg-[#CA0100] text-white text-xs font-extrabold"
        >
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const finalPrice = car.price + selectedTrim.extraPrice;
  const finalMonthly = Math.round(
    car.monthlyPayment + selectedTrim.extraPrice / 85,
  );
  const isFav = favorites.includes(car.id);
  const isComp = compare.includes(car.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Link
        href="/catalog"
        className="inline-flex items-center gap-2 text-xs font-extrabold text-gray-500 hover:text-[#CA0100] transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Назад в каталог автомобилей</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Левая колонка: визуал и характеристики */}
        <div className="space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 p-8 border border-gray-200/80 min-h-[320px] flex flex-col justify-between relative">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold">
                В наличии с ПТС • {car.year} г.
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleFavorite(car.id)}
                  className={`p-2 rounded-xl bg-white shadow-2xs cursor-pointer ${
                    isFav
                      ? "text-[#CA0100]"
                      : "text-gray-400 hover:text-[#CA0100]"
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${isFav ? "fill-[#CA0100]" : ""}`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(car.id)}
                  className={`p-2 rounded-xl bg-white shadow-2xs cursor-pointer ${
                    isComp
                      ? "text-gray-900"
                      : "text-gray-400 hover:text-gray-900"
                  }`}
                >
                  <BarChart2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="text-center my-6">
              <span className="text-5xl sm:text-6xl font-black text-gray-800 tracking-tight block">
                {car.brand}
              </span>
              <span className="text-lg font-extrabold text-gray-400 mt-1 block">
                {car.model} • {car.bodyType}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs font-bold text-gray-600 bg-white/80 rounded-2xl p-3.5">
              <span>Выбранный цвет: {selectedColor.name}</span>
              <span
                className="w-5 h-5 rounded-full border border-gray-300"
                style={{ backgroundColor: selectedColor.hex }}
              />
            </div>
          </div>

          {/* Технические характеристики */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#F4F5F6] text-center space-y-1">
              <Gauge className="w-5 h-5 text-[#CA0100] mx-auto" />
              <p className="text-sm font-black text-gray-900">
                {car.power} л.с.
              </p>
              <p className="text-[11px] text-gray-500">{car.engine}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#F4F5F6] text-center space-y-1">
              <Settings className="w-5 h-5 text-[#CA0100] mx-auto" />
              <p className="text-sm font-black text-gray-900">
                {car.transmission}
              </p>
              <p className="text-[11px] text-gray-500">{car.drive} привод</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#F4F5F6] text-center space-y-1">
              <Fuel className="w-5 h-5 text-[#CA0100] mx-auto" />
              <p className="text-sm font-black text-gray-900">
                {car.fuelConsumption}
              </p>
              <p className="text-[11px] text-gray-500">Расход топлива</p>
            </div>
          </div>
        </div>

        {/* Правая колонка: выбор комплектации и цена */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase text-[#CA0100]">
              {car.brand}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">
              {car.title} — {selectedTrim.name}
            </h1>
          </div>

          {/* Выбор цвета */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-gray-500 uppercase">
              Цвет кузова:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {COLORS.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
                    selectedColor.name === color.name
                      ? "border-[#CA0100] bg-red-50/60 text-gray-900"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-gray-300"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Выбор комплектации */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-gray-500 uppercase">
              Комплектация:
            </p>
            <div className="space-y-2">
              {TRIMS.map((trim) => (
                <button
                  key={trim.name}
                  type="button"
                  onClick={() => setSelectedTrim(trim)}
                  className={`w-full p-3.5 rounded-2xl border text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                    selectedTrim.name === trim.name
                      ? "border-[#CA0100] bg-red-50/40"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div>
                    <p className="text-sm font-extrabold text-gray-900">
                      {trim.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {trim.features}
                    </p>
                  </div>
                  <span className="text-xs font-black text-[#CA0100] shrink-0">
                    {trim.extraPrice === 0
                      ? "Базовая"
                      : `+${trim.extraPrice.toLocaleString("ru-RU")} ₽`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Итоговая цена и кнопки */}
          <div className="p-6 rounded-3xl bg-[#F4F5F6] border border-gray-200/80 space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-gray-500 block">
                  Цена со скидкой:
                </span>
                <span className="text-3xl font-black text-gray-900">
                  {finalPrice.toLocaleString("ru-RU")} ₽
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-500 block">
                  В кредит от 4.9%:
                </span>
                <span className="text-base font-extrabold text-emerald-700">
                  {finalMonthly.toLocaleString("ru-RU")} ₽/мес
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsReserveOpen(true)}
                className="py-3.5 px-6 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition"
              >
                Забронировать онлайн
              </button>
              <Link
                href="/#credit"
                className="py-3.5 px-6 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-extrabold uppercase tracking-wider text-center transition"
              >
                Рассчитать автокредит
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold text-gray-600">
              <span className="flex items-center gap-1.5">
                <Gift className="w-4 h-4 text-[#CA0100]" />
                КАСКО + резина в подарок
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#CA0100]" />
                Гарантия 5 лет
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Модалка бронирования */}
      {isReserveOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-gray-900">
                Бронирование авто
              </h3>
              <button
                type="button"
                onClick={() => setIsReserveOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-gray-50">
              <p className="text-sm font-extrabold text-gray-900">
                {car.title} ({selectedTrim.name})
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Цвет: {selectedColor.name}
              </p>
              <p className="text-lg font-black text-[#CA0100] mt-1">
                {finalPrice.toLocaleString("ru-RU")} ₽
              </p>
            </div>

                       <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!phone.trim()) return;
                saveBookingRecord({
                  type: "Бронь авто",
                  title: `${car.title} (${selectedTrim.name})`,
                  details: `Цвет: ${selectedColor.name} • Тел: ${phone}`,
                  priceText: `${finalPrice.toLocaleString("ru-RU")} ₽`,
                });
                alert(
                  `Автомобиль забронирован на 24 часа! Менеджер позвонит на ${phone}.`,
                );
                setIsReserveOpen(false);
                setPhone("");
              }}
              className="space-y-3"
            >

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
                Подтвердить бронь
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
