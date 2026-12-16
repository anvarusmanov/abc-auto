'use client';

import Link from 'next/link';
import { Heart, Trash2 } from 'lucide-react';
import { CARS_DATA, useCarStore } from '@/entities/car';

export function FavoritesView() {
  const { favorites, toggleFavorite } = useCarStore();
  const favCars = CARS_DATA.filter((c) => favorites.includes(c.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
          Избранные автомобили ({favCars.length})
        </h1>
        {favCars.length > 0 && (
          <button
            type="button"
            onClick={() => favCars.forEach((c) => toggleFavorite(c.id))}
            className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:text-[#CA0100] flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" /> Очистить
          </button>
        )}
      </div>

      {favCars.length === 0 ? (
        <div className="bg-gray-50 rounded-3xl p-14 text-center space-y-4 border border-gray-200">
          <Heart className="w-12 h-12 text-gray-300 mx-auto" />
          <p className="text-base font-extrabold text-gray-900">В избранном пока пусто</p>
          <Link
            href="/catalog"
            className="inline-block px-6 py-3 rounded-xl bg-[#CA0100] text-white text-xs font-extrabold uppercase"
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {favCars.map((car) => (
            <div key={car.id} className="bg-white rounded-3xl border border-gray-200 p-5 space-y-3">
              <div className="flex items-start justify-between">
                <h2 className="text-base font-extrabold text-gray-900">{car.title}</h2>
                <button
                  type="button"
                  onClick={() => toggleFavorite(car.id)}
                  className="text-[#CA0100] cursor-pointer"
                >
                  <Heart className="w-5 h-5 fill-[#CA0100]" />
                </button>
              </div>
              <p className="text-xl font-black text-gray-900">
                от {car.price.toLocaleString('ru-RU')} ₽
              </p>
              <Link
                href={`/cars/${car.id}`}
                className="block w-full py-2.5 rounded-xl bg-[#CA0100] text-white text-xs font-extrabold text-center"
              >
                Открыть авто
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
