'use client';

import { useState } from 'react';
import Link from 'next/link';
import { User, Phone, Mail, LogOut, ClipboardList, CheckCircle2, Trash2 } from 'lucide-react';
import { useProfileStore } from '@/entities/car';

export function ProfileView() {
  const { user, bookings, isLoaded, register, login, logout, deleteBooking } = useProfileStore();

  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isLoaded) {
    return <div className="max-w-7xl mx-auto px-6 py-16 text-sm text-gray-500">Загрузка кабинета...</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'register') {
      const err = register({ name, phone, email, password });
      if (err) setError(err);
    } else {
      const err = login(phone, password);
      if (err) setError(err);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="bg-white rounded-3xl border border-gray-200 p-7 shadow-lg space-y-5">
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-gray-100 text-xs font-extrabold">
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2.5 rounded-lg cursor-pointer transition ${
                mode === 'register' ? 'bg-[#CA0100] text-white' : 'text-gray-600'
              }`}
            >
              Регистрация
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2.5 rounded-lg cursor-pointer transition ${
                mode === 'login' ? 'bg-[#CA0100] text-white' : 'text-gray-600'
              }`}
            >
              Вход
            </button>
          </div>

          <div>
            <h1 className="text-xl font-black text-gray-900">
              {mode === 'register' ? 'Создать аккаунт ABC AUTO' : 'Вход в личный кабинет'}
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Все ваши брони автомобилей, расчёты автокредита и закреплённые акции сохраняются здесь.
            </p>
          </div>

          {error && (
            <p className="text-xs font-bold text-[#CA0100] bg-red-50 px-3.5 py-2.5 rounded-xl">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'register' && (
              <>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше имя *"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (необязательно)"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
                />
              </>
            )}

            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Телефон (+7 999 123-45-67) *"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
            />

            <input
              type="password"
              required
              minLength={4}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Пароль (минимум 4 символа) *"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CA0100]"
            />

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#CA0100] hover:bg-[#a80100] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition"
            >
              {mode === 'register' ? 'Зарегистрироваться' : 'Войти'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Карточка клиента */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#CA0100] text-white flex items-center justify-center font-black text-xl">
            {user.name[0]?.toUpperCase() || <User className="w-6 h-6" />}
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-black text-gray-900">{user.name}</h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-semibold">
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#CA0100]" /> {user.phone}
              </span>
              {user.email && (
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#CA0100]" /> {user.email}
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={logout}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:text-[#CA0100] flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Выйти
        </button>
      </div>

      {/* История броней и заявок */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-[#CA0100]" />
          <span>История броней и заявок ({bookings.length})</span>
        </h2>

        {bookings.length === 0 ? (
          <div className="bg-[#F4F5F6] rounded-3xl p-12 text-center space-y-3 border border-gray-200">
            <p className="text-sm font-extrabold text-gray-900">Пока нет ни одной брони или заявки</p>
            <p className="text-xs text-gray-500">
              Забронируйте автомобиль в каталоге, рассчитайте кредит или закрепите акцию — всё появится здесь.
            </p>
            <Link
              href="/catalog"
              className="inline-block px-5 py-2.5 rounded-xl bg-[#CA0100] text-white text-xs font-extrabold uppercase"
            >
              Открыть каталог авто
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookings.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-gray-200 p-5 space-y-3 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-red-50 text-[#CA0100] text-[11px] font-extrabold uppercase">
                    {item.type}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {item.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteBooking(item.id)}
                      className="text-gray-400 hover:text-[#CA0100] cursor-pointer"
                      title="Удалить запись"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-base font-extrabold text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.details}</p>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-gray-400">
                    #{item.id} • от {item.date}
                  </span>
                  <span className="text-sm font-black text-gray-900">{item.priceText}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
