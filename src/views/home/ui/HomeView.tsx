'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Heart,
  BarChart2,
  ShieldCheck,
  Gift,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal,
  X,
  Star,
} from 'lucide-react';
import { Car, CARS_DATA, useCarStore, saveBookingRecord } from '@/entities/car';

const BRANDS = ['Все', 'Kia', 'Hyundai', 'Toyota', 'Skoda', 'BMW', 'Mercedes-Benz'];
const BODY_TYPES = ['Любой кузов', 'Седан', 'Кроссовер', 'Хэтчбек'];
const TRANSMISSIONS = ['Любая КПП', 'Автомат', 'Робот'];

export function HomeView() {
  const { favorites, compare, toggleFavorite, toggleCompare } = useCarStore();

  // Состояния быстрого подбора авто
  const [selectedBrand, setSelectedBrand] = useState('Все');
  const [selectedBody, setSelectedBody] = useState('Любой кузов');
  const [selectedTrans, setSelectedTrans] = useState('Любая КПП');
  const [maxPrice, setMaxPrice] = useState(6500000);

  // Состояния калькулятора автокредита
  const [loanAmount, setLoanAmount] = useState(1500000);
  const [loanMonths, setLoanMonths] = useState(36);
  const [downPayment, setDownPayment] = useState(300000);
  const [creditName, setCreditName] = useState('');
  const [creditPhone, setCreditPhone] = useState('');

  // Модалка резерва авто и акция конкурентов
  const [reserveCar, setReserveCar] = useState<Car | null>(null);
  const [reservePhone, setReservePhone] = useState('');
  const [competitorPhone, setCompetitorPhone] = useState('');

  const filteredCars = useMemo(() => {
    return CARS_DATA.filter((car) => {
      const matchBrand = selectedBrand === 'Все' || car.brand === selectedBrand;
      const matchBody = selectedBody === 'Любой кузов' || car.bodyType === selectedBody;
      const matchTrans = selectedTrans === 'Любая КПП' || car.transmission === selectedTrans;
      const matchPrice = car.price <= maxPrice;
      return matchBrand && matchBody && matchTrans && matchPrice;
    });
  }, [selectedBrand, selectedBody, selectedTrans, maxPrice]);

  // Расчёт ежемесячного платежа по ставке 4.9% годовых
  const monthlyPayment = useMemo(() => {
    const principal = Math.max(100000, loanAmount - downPayment);
    const monthlyRate = 0.049 / 12;
    const payment =
      (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanMonths));
    return Math.round(payment);
  }, [loanAmount, loanMonths, downPayment]);

    const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reserveCar || !reservePhone.trim()) return;
    saveBookingRecord({
      type: 'Бронь авто',
      title: reserveCar.title,
      details: `Резерв онлайн • Тел: ${reservePhone}`,
      priceText: `от ${reserveCar.price.toLocaleString('ru-RU')} ₽`,
    });
    alert(`Автомобиль «${reserveCar.title}» забронирован на 24 часа! Менеджер позвонит на ${reservePhone}.`);
    setReserveCar(null);
    setReservePhone('');
  };

  return (
    <div className="space-y-14">
      {/* 1. Hero-баннер распродажи */}
      <section className="bg-gradient-to-r from-[#F4F5F6] via-gray-100 to-gray-200 border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#CA0100] text-white text-xs font-extrabold uppercase tracking-wider">
              Осталось всего 10 авто!
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight">
              Грандиозная распродажа тестового парка!
            </h1>
            <p className="text-base sm:text-lg text-gray-600 font-medium">
              Узнай свою цену с выгодой до 350 000 ₽ и ставкой по автокредиту от 4.9% годовых.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/catalog"
                className="px-7 py-3.5 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider transition shadow-md"
              >
                Смотреть все авто
              </Link>
              <a
                href="#credit"
                className="px-7 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 text-xs font-extrabold uppercase tracking-wider transition"
              >
                Рассчитать кредит
              </a>
            </div>
          </div>

          <div className="w-full max-w-md rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-[#CA0100] p-8 text-white shadow-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-red-300">Спецпредложение месяца</p>
            <p className="text-2xl font-black">КАСКО + Зимняя резина в подарок</p>
            <p className="text-xs text-gray-300 leading-relaxed">
              При покупке любого нового автомобиля с ПТС в наличии до конца недели.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Быстрый подбор авто (Марки + Фильтр) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-[#CA0100]" />
              <span>Быстрый подбор авто</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('Все');
                setSelectedBody('Любой кузов');
                setSelectedTrans('Любая КПП');
                setMaxPrice(6500000);
              }}
              className="text-xs font-bold text-gray-400 hover:text-[#CA0100] cursor-pointer"
            >
              Сбросить всё
            </button>
          </div>

          {/* Плитки марок */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {BRANDS.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className={`py-3 px-3 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                  selectedBrand === brand
                    ? 'border-[#CA0100] bg-red-50 text-[#CA0100]'
                    : 'border-gray-200 bg-gray-50/60 text-gray-700 hover:border-gray-300'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          {/* Ползунок цены и селекты */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end pt-2">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-500">Цена до:</span>
                <span className="text-[#CA0100]">{maxPrice.toLocaleString('ru-RU')} ₽</span>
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

            <select
              value={selectedBody}
              onChange={(e) => setSelectedBody(e.target.value)}
              className="px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#CA0100]"
            >
              {BODY_TYPES.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>

            <select
              value={selectedTrans}
              onChange={(e) => setSelectedTrans(e.target.value)}
              className="px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#CA0100]"
            >
              {TRANSMISSIONS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <a
              href="#cars-list"
              className="py-3.5 px-6 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider text-center transition"
            >
              Показать {filteredCars.length} авто
            </a>
          </div>
        </div>
      </section>

      {/* 3. Витрина: Автомобили в наличии с ПТС */}
      <section id="cars-list" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            Автомобили в наличии с ПТС
          </h2>
          <Link href="/catalog" className="text-xs font-extrabold text-[#CA0100] hover:underline uppercase">
            Весь каталог →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => {
            const isFav = favorites.includes(car.id);
            const isComp = compare.includes(car.id);
            const benefit = car.oldPrice ? car.oldPrice - car.price : 200000;

            return (
              <div
                key={car.id}
                className="bg-white rounded-3xl border border-gray-200/90 p-5 shadow-xs hover:shadow-xl transition flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Заголовок и иконки */}
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/cars/${car.id}`} className="hover:text-[#CA0100] transition">
                      <h3 className="text-lg font-extrabold text-gray-900 leading-snug">
                        {car.title}
                      </h3>
                    </Link>
                                            <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleFavorite(car.id)}
                        aria-label="В избранное"
                        className={`p-1.5 rounded-lg cursor-pointer transition ${
                          isFav
                            ? 'text-[#CA0100] bg-red-50'
                            : 'text-gray-400 hover:text-[#CA0100]'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-[#CA0100]' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompare(car.id)}
                        aria-label="Сравнить"
                        className={`p-1.5 rounded-lg cursor-pointer transition ${
                          isComp
                            ? 'text-gray-900 bg-gray-100'
                            : 'text-gray-400 hover:text-gray-900'
                        }`}
                      >
                        <BarChart2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Плашка Предложение дня + Выгода */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white font-bold">
                      {car.isDealOfDay ? 'Предложение дня' : `${car.year} год`}
                    </span>
                    <span className="font-bold text-[#CA0100]">
                      Выгода до {benefit.toLocaleString('ru-RU')} ₽
                    </span>
                  </div>

                  {/* Визуальный блок авто и подарки */}
                  <div className="rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-4 border border-gray-100 flex items-center justify-between gap-3">
                    <div className="space-y-1.5 text-[11px] font-semibold text-gray-700">
                      <div className="flex items-center gap-1.5">
                        <Gift className="w-3.5 h-3.5 text-[#CA0100] shrink-0" />
                        <span>Оборудование в подарок</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#CA0100] shrink-0" />
                        <span>КАСКО в подарок</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#CA0100] shrink-0" />
                        <span>Комплект резины</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-2xl font-black text-gray-300 block select-none">
                        {car.brand}
                      </span>
                      <span className="text-[11px] font-bold text-gray-400">{car.bodyType}</span>
                    </div>
                  </div>

                  {/* Цена и кредит */}
                  <div className="flex items-baseline justify-between pt-1">
                    <div>
                      <span className="text-[11px] text-gray-400 block">Цена со скидкой:</span>
                      <span className="text-xl font-black text-gray-900">
                        от {car.price.toLocaleString('ru-RU')} ₽
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-gray-400 block">В кредит:</span>
                      <span className="text-xs font-extrabold text-emerald-700">
                        от {car.monthlyPayment.toLocaleString('ru-RU')} ₽/мес
                      </span>
                    </div>
                  </div>

                  {/* Характеристики */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-[11px] font-semibold text-gray-600 text-center">
                    <span className="py-1 px-2 rounded-lg bg-gray-50">{car.power} л.с.</span>
                    <span className="py-1 px-2 rounded-lg bg-gray-50">{car.transmission}</span>
                    <span className="py-1 px-2 rounded-lg bg-gray-50">{car.fuelConsumption}</span>
                  </div>
                </div>

                {/* 3 кнопки снизу как на макете */}
                <div className="grid grid-cols-3 gap-2 pt-4 mt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setReserveCar(car)}
                    className="py-2.5 px-2 rounded-lg bg-[#CA0100] hover:bg-[#a80100] text-white text-[11px] font-extrabold cursor-pointer transition"
                  >
                    Резерв онлайн
                  </button>
                  <button
                    type="button"
                    onClick={() => setReserveCar(car)}
                    className="py-2.5 px-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-[11px] font-extrabold cursor-pointer transition"
                  >
                    Купить
                  </button>
                  <Link
                    href={`/cars/${car.id}`}
                    className="py-2.5 px-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-[11px] font-extrabold text-center transition"
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Красный баннер: Перебьём предложения от конкурентов */}
      <section id="promo" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#CA0100] via-[#a80100] to-gray-950 text-white p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Перебьём предложения от конкурентов!
            </h2>
            <p className="text-sm text-red-100">
              Скидки до 15% на стоимость любого автомобиля при предъявлении расчёта из другого автосалона.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!competitorPhone.trim()) return;
              alert(`Заявка принята! Спецпредложение будет отправлено на ${competitorPhone}.`);
              setCompetitorPhone('');
            }}
            className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
          >
            <input
              type="tel"
              required
              value={competitorPhone}
              onChange={(e) => setCompetitorPhone(e.target.value)}
              placeholder="Ваш телефон *"
              className="flex-1 px-4 py-3.5 rounded-xl bg-white text-gray-900 text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-gray-950 hover:bg-gray-900 text-white text-xs font-extrabold uppercase tracking-wider transition cursor-pointer shrink-0"
            >
              Получить предложение
            </button>
          </form>
        </div>
      </section>

      {/* 5. Интерактивная заявка на автокредит */}
      <section id="credit" className="bg-[#F4F5F6] py-14 px-4 sm:px-6 border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto space-y-8">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            Заявка на автокредит от 4.9%
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Левая часть с ползунками расчёта */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xs space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-500">Стоимость автомобиля:</span>
                  <span className="text-base font-black text-gray-900">
                    {loanAmount.toLocaleString('ru-RU')} ₽
                  </span>
                </div>
                <input
                  type="range"
                  min={800000}
                  max={6000000}
                  step={100000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full accent-[#CA0100] cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-500">Первоначальный взнос:</span>
                  <span className="text-base font-black text-gray-900">
                    {downPayment.toLocaleString('ru-RU')} ₽
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={3000000}
                  step={50000}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full accent-[#CA0100] cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-500">Срок кредита:</span>
                  <span className="text-base font-black text-gray-900">{loanMonths} мес.</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={84}
                  step={6}
                  value={loanMonths}
                  onChange={(e) => setLoanMonths(Number(e.target.value))}
                  className="w-full accent-[#CA0100] cursor-pointer"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-gray-400 block">Ежемесячный платёж:</span>
                  <span className="text-2xl sm:text-3xl font-black text-[#CA0100]">
                    {monthlyPayment.toLocaleString('ru-RU')} ₽ / мес
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Одобрение по 2 документам за 15 мин</span>
                </div>
              </div>
            </div>

            {/* Правая карточка отправки заявки */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!creditPhone.trim()) return;
                alert(`Заявка на автокредит (${monthlyPayment.toLocaleString('ru-RU')} ₽/мес) отправлена!`);
                setCreditName('');
                setCreditPhone('');
              }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-lg space-y-4"
            >
              <div>
                <p className="text-sm font-bold text-gray-500">Ваша персональная выгода:</p>
                <p className="text-3xl font-black text-[#CA0100]">300 000 ₽</p>
              </div>
              <input
                type="text"
                value={creditName}
                onChange={(e) => setCreditName(e.target.value)}
                placeholder="Ваше имя"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
              />
              <input
                type="tel"
                required
                value={creditPhone}
                onChange={(e) => setCreditPhone(e.target.value)}
                placeholder="Ваш телефон *"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider transition cursor-pointer"
              >
                Получить предложение
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 6. Банки-партнёры и рейтинги доверия */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <h2 className="text-2xl font-black text-gray-900">Банки-партнёры и рейтинги</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Альфа-Банк', 'ВСК Страхование', 'Совкомбанк', 'Росгосстрах'].map((bank) => (
            <div
              key={bank}
              className="bg-[#F4F5F6] rounded-2xl p-6 text-center font-extrabold text-gray-800 border border-gray-200/60"
            >
              {bank}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-gray-200/80 flex items-center justify-between">
            <div>
              <p className="text-base font-black text-gray-900">Яндекс Карты</p>
              <p className="text-xs text-gray-400">Название автосалона ABC AUTO</p>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white font-black text-sm">
                4.5
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-200/80 flex items-center justify-between">
            <div>
              <p className="text-base font-black text-gray-900">Google Maps</p>
              <p className="text-xs text-gray-400">Официальный дилерский центр</p>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white font-black text-sm">
                4.1
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Модальное окно резерва автомобиля */}
      {reserveCar && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-gray-900">Онлайн-резерв авто</h3>
              <button
                type="button"
                onClick={() => setReserveCar(null)}
                className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-gray-50">
              <p className="text-sm font-extrabold text-gray-900">{reserveCar.title}</p>
              <p className="text-base font-black text-[#CA0100] mt-1">
                от {reserveCar.price.toLocaleString('ru-RU')} ₽
              </p>
            </div>

            <form onSubmit={handleReserveSubmit} className="space-y-3">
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
                className="w-full py-3.5 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider transition cursor-pointer"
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
