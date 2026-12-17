'use client';

import Link from 'next/link';
import { BarChart2, Trash2, CheckCircle2 } from 'lucide-react';
import { CARS_DATA, useCarStore } from '@/entities/car';

export function CompareView() {
  const { compare, toggleCompare } = useCarStore();
  const compareCars = CARS_DATA.filter((c) => compare.includes(c.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
            Сравнение автомобилей ({compareCars.length})
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Сравните характеристики, мощность, расход и ежемесячный платёж
          </p>
        </div>

        {compareCars.length > 0 && (
          <button
            type="button"
            onClick={() => compareCars.forEach((c) => toggleCompare(c.id))}
            className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:text-[#CA0100] flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" /> Очистить список
          </button>
        )}
      </div>

      {compareCars.length === 0 ? (
        <div className="bg-gray-50 rounded-3xl p-14 text-center space-y-4 border border-gray-200">
          <BarChart2 className="w-12 h-12 text-gray-300 mx-auto" />
          <p className="text-base font-extrabold text-gray-900">Список сравнения пуст</p>
          <p className="text-xs text-gray-500">
            Нажмите на иконку графика на карточках авто в каталоге, чтобы сравнить модели.
          </p>
          <Link
            href="/catalog"
            className="inline-block px-6 py-3 rounded-xl bg-[#CA0100] text-white text-xs font-extrabold uppercase"
          >
            Выбрать авто в каталоге
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-3xl border border-gray-200 shadow-2xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/70">
                <th className="p-4 font-extrabold text-gray-500 uppercase w-48">Параметр</th>
                {compareCars.map((car) => (
                  <th key={car.id} className="p-4 min-w-[220px]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold text-[#CA0100] block">{car.brand}</span>
                        <Link href={`/cars/${car.id}`} className="text-sm font-black text-gray-900 hover:text-[#CA0100]">
                          {car.title}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleCompare(car.id)}
                        className="text-gray-400 hover:text-[#CA0100] cursor-pointer"
                        title="Убрать"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
              <tr>
                <td className="p-4 text-gray-400 font-bold">Цена со скидкой</td>
                {compareCars.map((car) => (
                  <td key={car.id} className="p-4 text-base font-black text-gray-900">
                    от {car.price.toLocaleString('ru-RU')} ₽
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-gray-400 font-bold">Платёж в кредит</td>
                {compareCars.map((car) => (
                  <td key={car.id} className="p-4 font-extrabold text-emerald-700">
                    от {car.monthlyPayment.toLocaleString('ru-RU')} ₽/мес
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-gray-400 font-bold">Тип кузова</td>
                {compareCars.map((car) => (
                  <td key={car.id}>{car.bodyType}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-gray-400 font-bold">Двигатель и мощность</td>
                {compareCars.map((car) => (
                  <td key={car.id}>{car.engine} ({car.power} л.с.)</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-gray-400 font-bold">Коробка передач</td>
                {compareCars.map((car) => (
                  <td key={car.id}>{car.transmission}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-gray-400 font-bold">Привод</td>
                {compareCars.map((car) => (
                  <td key={car.id}>{car.drive}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-gray-400 font-bold">Расход топлива</td>
                {compareCars.map((car) => (
                  <td key={car.id}>{car.fuelConsumption}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-gray-400 font-bold">Наличие ПТС</td>
                {compareCars.map((car) => (
                  <td key={car.id}>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> В наличии
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4"></td>
                {compareCars.map((car) => (
                  <td key={car.id} className="p-4">
                    <Link
                      href={`/cars/${car.id}`}
                      className="inline-block w-full py-2.5 px-4 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold text-center transition"
                    >
                      Выбрать авто
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
