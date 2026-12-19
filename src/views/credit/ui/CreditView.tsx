'use client';

import { useState, useMemo } from 'react';
import { CheckCircle2, Percent, RefreshCw, ShieldCheck, Car as CarIcon } from 'lucide-react';
import { CARS_DATA, saveBookingRecord } from '@/entities/car';


export function CreditView() {
  const [selectedCarId, setSelectedCarId] = useState(CARS_DATA[0].id);
  const [program, setProgram] = useState<'credit' | 'installment' | 'tradein'>('credit');
  const [downPayment, setDownPayment] = useState(350000);
  const [months, setMonths] = useState(48);
  const [oldCarInfo, setOldCarInfo] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const selectedCar = useMemo(
    () => CARS_DATA.find((c) => c.id === selectedCarId) || CARS_DATA[0],
    [selectedCarId],
  );

  // Скидка по программе Trade-in: 250 000 ₽
  const effectivePrice = useMemo(() => {
    return program === 'tradein' ? Math.max(500000, selectedCar.price - 250000) : selectedCar.price;
  }, [selectedCar, program]);

  const monthlyPayment = useMemo(() => {
    const principal = Math.max(100000, effectivePrice - downPayment);
    if (program === 'installment') {
      return Math.round(principal / months);
    }
    const rate = 0.049 / 12;
    return Math.round((principal * rate) / (1 - Math.pow(1 + rate, -months)));
  }, [effectivePrice, downPayment, months, program]);

   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    saveBookingRecord({
      type: 'Автокредит / Trade-in',
      title: selectedCar.title,
      details: `Срок: ${months} мес. • Взнос: ${downPayment.toLocaleString('ru-RU')} ₽ • Тел: ${phone}`,
      priceText: `${monthlyPayment.toLocaleString('ru-RU')} ₽ / мес`,
    });
    alert(
      `Заявка на ${selectedCar.title} (${monthlyPayment.toLocaleString('ru-RU')} ₽/мес) принята! Менеджер перезвонит на ${phone} через 5 минут.`,
    );
    setName('');
    setPhone('');
    setOldCarInfo('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Заголовок и преимущества */}
      <div className="rounded-3xl bg-gradient-to-r from-gray-900 via-gray-800 to-[#CA0100] text-white p-8 sm:p-10 space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-extrabold uppercase tracking-wider">
          Одобрение в 98% случаев
        </span>
        <h1 className="text-3xl sm:text-4xl font-black">
          Автокредит от 4.9%, Рассрочка 0% и Trade-in
        </h1>
        <p className="text-sm text-gray-200 max-w-2xl">
          Выберите автомобиль из наличия, настройте комфортный ежемесячный платёж и получите выгоду до 250 000 ₽ при обмене старого авто.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs font-bold">
          <div className="p-3.5 rounded-2xl bg-white/10 flex items-center gap-2.5">
            <Percent className="w-5 h-5 text-red-300 shrink-0" />
            <span>Первый взнос от 0 ₽</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/10 flex items-center gap-2.5">
            <RefreshCw className="w-5 h-5 text-red-300 shrink-0" />
            <span>Доп. скидка 250 000 ₽ по Trade-in</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/10 flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-red-300 shrink-0" />
            <span>КАСКО в подарок при оформлении</span>
          </div>
        </div>
      </div>

      {/* Переключатель программ */}
      <div className="flex flex-wrap gap-2.5">
        {[
          { id: 'credit', label: 'Автокредит от 4.9%' },
          { id: 'installment', label: 'Рассрочка 0% без переплат' },
          { id: 'tradein', label: 'Обмен авто (Trade-in)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setProgram(tab.id as 'credit' | 'installment' | 'tradein')}
            className={`px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wide transition cursor-pointer ${
              program === tab.id
                ? 'bg-[#CA0100] text-white shadow-sm'
                : 'bg-[#F4F5F6] text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Основной калькулятор и форма */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          {/* Выбор авто */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold uppercase text-gray-500 flex items-center gap-1.5">
              <CarIcon className="w-4 h-4 text-[#CA0100]" />
              <span>1. Выберите автомобиль из наличия:</span>
            </label>
            <select
              value={selectedCarId}
              onChange={(e) => setSelectedCarId(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#CA0100]"
            >
              {CARS_DATA.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.title} — {car.price.toLocaleString('ru-RU')} ₽
                </option>
              ))}
            </select>
          </div>

          {/* Первоначальный взнос */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-gray-500">2. Первоначальный взнос:</span>
              <span className="text-base font-black text-gray-900">
                {downPayment.toLocaleString('ru-RU')} ₽
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.max(500000, effectivePrice - 200000)}
              step={50000}
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full accent-[#CA0100] cursor-pointer"
            />
          </div>

          {/* Срок */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-gray-500">3. Срок выплаты:</span>
              <span className="text-base font-black text-[#CA0100]">{months} мес.</span>
            </div>
            <input
              type="range"
              min={6}
              max={84}
              step={6}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full accent-[#CA0100] cursor-pointer"
            />
          </div>

          {program === 'tradein' && (
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase text-gray-500 block">
                Ваш текущий автомобиль для оценки в Trade-in:
              </label>
              <input
                type="text"
                value={oldCarInfo}
                onChange={(e) => setOldCarInfo(e.target.value)}
                placeholder="Например: Toyota Camry 2018, 2.5 AT"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
              />
            </div>
          )}

          {/* Итог расчёта */}
          <div className="p-5 rounded-2xl bg-[#F4F5F6] flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs text-gray-500 block">Цена авто по программе:</span>
              <span className="text-xl font-black text-gray-900">
                {effectivePrice.toLocaleString('ru-RU')} ₽
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-gray-500 block">Ежемесячный платёж:</span>
              <span className="text-2xl font-black text-[#CA0100]">
                {monthlyPayment.toLocaleString('ru-RU')} ₽ / мес
              </span>
            </div>
          </div>
        </div>

        {/* Форма отправки */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-lg space-y-4"
        >
          <h2 className="text-lg font-black text-gray-900">Получить одобрение за 15 мин</h2>
          <p className="text-xs text-gray-500">
            Понадобятся только паспорт и водительское удостоверение. Без справок о доходах.
          </p>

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
            placeholder="+7 (999) 123-45-67 *"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
          />

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition"
          >
            Отправить заявку
          </button>

          <p className="text-[11px] text-emerald-700 font-bold flex items-center gap-1.5 pt-1">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> Бесплатная бронь выбранного авто на 24 часа
          </p>
        </form>
      </div>
    </div>
  );
}
