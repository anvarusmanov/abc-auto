"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  SlidersHorizontal,
  RotateCcw,
  Heart,
  BarChart2,
  Gift,
  ShieldCheck,
  X,
} from "lucide-react";
import { Car, CARS_DATA, useCarStore, saveBookingRecord } from '@/entities/car';


const BRANDS = [
  "Все",
  "Kia",
  "Hyundai",
  "Toyota",
  "Skoda",
  "BMW",
  "Mercedes-Benz",
];
const BODIES = ["Все", "Седан", "Кроссовер", "Хэтчбек"];
const TRANSMISSIONS = ["Все", "Автомат", "Робот"];

export function CatalogView() {
  const searchParams = useSearchParams();
  const { favorites, compare, toggleFavorite, toggleCompare } = useCarStore();

  const [selectedBrand, setSelectedBrand] = useState(
    searchParams.get("brand") || "Все",
  );
  const [selectedBody, setSelectedBody] = useState("Все");
  const [selectedTrans, setSelectedTrans] = useState("Все");
  const [onlyUsed, setOnlyUsed] = useState(searchParams.get("used") === "true");
  const [maxPrice, setMaxPrice] = useState(6500000);
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">(
    "default",
  );
  const [reserveCar, setReserveCar] = useState<Car | null>(null);
  const [reservePhone, setReservePhone] = useState("");

  useEffect(() => {
    setSelectedBrand(searchParams.get("brand") || "Все");
    setOnlyUsed(searchParams.get("used") === "true");
  }, [searchParams]);

  const filteredCars = useMemo(() => {
    const list = CARS_DATA.filter((car) => {
      const matchBrand = selectedBrand === "Все" || car.brand === selectedBrand;
      const matchBody = selectedBody === "Все" || car.bodyType === selectedBody;
      const matchTrans =
        selectedTrans === "Все" || car.transmission === selectedTrans;
      const matchUsed = !onlyUsed || Boolean(car.isUsed);
      const matchPrice = car.price <= maxPrice;
      return matchBrand && matchBody && matchTrans && matchUsed && matchPrice;
    });

    if (sortBy === "price-asc")
      return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc")
      return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selectedBrand, selectedBody, selectedTrans, onlyUsed, maxPrice, sortBy]);

  const resetFilters = () => {
    setSelectedBrand("Все");
    setSelectedBody("Все");
    setSelectedTrans("Все");
    setOnlyUsed(false);
    setMaxPrice(6500000);
    setSortBy("default");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
            {onlyUsed ? "Автомобили с пробегом" : "Каталог автомобилей"} (
            {filteredCars.length})
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Все автомобили в наличии с ПТС • Выгода по Trade-in до 350 000 ₽
          </p>
        </div>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value as "default" | "price-asc" | "price-desc")
          }
          className="px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#CA0100] w-fit cursor-pointer"
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Левый сайдбар фильтров */}
        <aside className="bg-[#F4F5F6] rounded-3xl p-5 border border-gray-200/80 space-y-5 h-fit">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black text-gray-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#CA0100]" />
              Фильтры
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-bold text-gray-500 hover:text-[#CA0100] flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Сбросить
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-extrabold uppercase text-gray-400">
              Марка авто
            </p>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {BRANDS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-3 py-2 rounded-xl text-left text-xs font-extrabold transition cursor-pointer ${
                    selectedBrand === brand
                      ? "bg-[#CA0100] text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-gray-500">Цена до:</span>
              <span className="text-[#CA0100]">
                {maxPrice.toLocaleString("ru-RU")} ₽
              </span>
            </div>
            <input
              type="range"
              min={1500000}
              max={6500000}
              step={100000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#CA0100] cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-extrabold uppercase text-gray-400">
              Тип кузова
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {BODIES.map((body) => (
                <button
                  key={body}
                  type="button"
                  onClick={() => setSelectedBody(body)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold cursor-pointer ${
                    selectedBody === body
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-700"
                  }`}
                >
                  {body}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-extrabold uppercase text-gray-400">
              Коробка передач
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {TRANSMISSIONS.map((tr) => (
                <button
                  key={tr}
                  type="button"
                  onClick={() => setSelectedTrans(tr)}
                  className={`py-2 px-1 rounded-xl text-xs font-bold cursor-pointer ${
                    selectedTrans === tr
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-700"
                  }`}
                >
                  {tr}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={onlyUsed}
              onChange={(e) => setOnlyUsed(e.target.checked)}
              className="w-4 h-4 accent-[#CA0100]"
            />
            Только авто с пробегом
          </label>
        </aside>

        {/* Сетка авто */}
        <div className="lg:col-span-3">
          {filteredCars.length === 0 ? (
            <div className="bg-gray-50 rounded-3xl p-12 text-center space-y-3 border border-gray-200">
              <p className="text-sm font-bold text-gray-700">
                По выбранным фильтрам авто не найдены
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#CA0100] text-white text-xs font-extrabold cursor-pointer"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredCars.map((car) => {
                const isFav = favorites.includes(car.id);
                const isComp = compare.includes(car.id);
                const benefit = car.oldPrice
                  ? car.oldPrice - car.price
                  : 200000;

                return (
                  <div
                    key={car.id}
                    className="bg-white rounded-3xl border border-gray-200 p-5 shadow-2xs hover:shadow-lg transition flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/cars/${car.id}`}
                          className="hover:text-[#CA0100] transition"
                        >
                          <h2 className="text-base font-extrabold text-gray-900">
                            {car.title}
                          </h2>
                        </Link>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleFavorite(car.id)}
                            className={`p-1.5 rounded-lg cursor-pointer ${
                              isFav
                                ? "text-[#CA0100] bg-red-50"
                                : "text-gray-400 hover:text-[#CA0100]"
                            }`}
                          >
                            <Heart
                              className={`w-4 h-4 ${isFav ? "fill-[#CA0100]" : ""}`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCompare(car.id)}
                            className={`p-1.5 rounded-lg cursor-pointer ${
                              isComp
                                ? "text-gray-900 bg-gray-100"
                                : "text-gray-400 hover:text-gray-900"
                            }`}
                          >
                            <BarChart2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white font-bold">
                          {car.isUsed ? "С пробегом" : "В наличии с ПТС"}
                        </span>
                        <span className="font-bold text-[#CA0100]">
                          Выгода до {benefit.toLocaleString("ru-RU")} ₽
                        </span>
                      </div>

                      <div className="rounded-2xl bg-gray-50 p-4 flex items-center justify-between border border-gray-100">
                        <div className="space-y-1 text-[11px] font-semibold text-gray-600">
                          <p className="flex items-center gap-1.5">
                            <Gift className="w-3.5 h-3.5 text-[#CA0100]" />{" "}
                            Подарки от салона
                          </p>
                          <p className="flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#CA0100]" />{" "}
                            Гарантия 5 лет
                          </p>
                        </div>
                        <span className="text-xl font-black text-gray-300">
                          {car.brand}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between pt-1">
                        <div>
                          <span className="text-[11px] text-gray-400 block">
                            Цена со скидкой:
                          </span>
                          <span className="text-xl font-black text-gray-900">
                            от {car.price.toLocaleString("ru-RU")} ₽
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[11px] text-gray-400 block">
                            В кредит:
                          </span>
                          <span className="text-xs font-extrabold text-emerald-700">
                            от {car.monthlyPayment.toLocaleString("ru-RU")}{" "}
                            ₽/мес
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-4 mt-4 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={() => setReserveCar(car)}
                        className="py-2.5 rounded-lg bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold cursor-pointer transition"
                      >
                        Резерв онлайн
                      </button>
                      <Link
                        href={`/cars/${car.id}`}
                        className="py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-extrabold text-center transition"
                      >
                        Подробнее
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Модалка резерва */}
      {reserveCar && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-gray-900">
                Онлайн-резерв авто
              </h3>
              <button
                type="button"
                onClick={() => setReserveCar(null)}
                className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm font-bold text-gray-900">
              {reserveCar.title}
            </p>
                        <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!reservePhone.trim()) return;
                saveBookingRecord({
                  type: 'Бронь авто',
                  title: reserveCar.title,
                  details: `Резерв онлайн • Тел: ${reservePhone}`,
                  priceText: `от ${reserveCar.price.toLocaleString('ru-RU')} ₽`,
                });
                alert(`Автомобиль «${reserveCar.title}» забронирован! Менеджер позвонит на ${reservePhone}.`);
                setReserveCar(null);
                setReservePhone('');
              }}
              className="space-y-3"
            >

              <input
                type="tel"
                required
                value={reservePhone}
                onChange={(e) => setReservePhone(e.target.value)}
                placeholder="+7 (999) 123-45-67 *"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Забронировать авто
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
