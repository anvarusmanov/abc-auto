'use client';

import { useState, useEffect } from 'react';

export interface UserAccount {
  name: string;
  phone: string;
  email: string;
  password: string;
}

export interface BookingRecord {
  id: string;
  type: 'Бронь авто' | 'Автокредит / Trade-in' | 'Спецпредложение';
  title: string;
  details: string;
  priceText: string;
  date: string;
  status: 'В обработке' | 'Подтверждено';
}

const USERS_KEY = 'abc_auto_users_v1';
const ACTIVE_USER_KEY = 'abc_auto_active_user_v1';
const BOOKINGS_KEY = 'abc_auto_bookings_v1';

export function saveBookingRecord(record: Omit<BookingRecord, 'id' | 'date' | 'status'>) {
  try {
    const existing: BookingRecord[] = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
    const newRecord: BookingRecord = {
      ...record,
      id: `ABC-${Date.now().toString().slice(-5)}`,
      date: new Date().toLocaleDateString('ru-RU'),
      status: 'В обработке',
    };
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify([newRecord, ...existing]));
    window.dispatchEvent(new Event('abc-profile-sync'));
  } catch {
    // ignore storage errors
  }
}

export function useProfileStore() {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const sync = () => {
      try {
        const active = localStorage.getItem(ACTIVE_USER_KEY);
        setUser(active ? JSON.parse(active) : null);
        setBookings(JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]'));
      } catch {
        setUser(null);
        setBookings([]);
      }
      setIsLoaded(true);
    };
    sync();
    window.addEventListener('abc-profile-sync', sync);
    return () => window.removeEventListener('abc-profile-sync', sync);
  }, []);

  const register = (data: UserAccount): string | null => {
    const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (users.some((u) => u.phone === data.phone.trim())) {
      return 'Пользователь с таким телефоном уже зарегистрирован.';
    }
    const clean = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      password: data.password,
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, clean]));
    localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(clean));
    setUser(clean);
    window.dispatchEvent(new Event('abc-profile-sync'));
    return null;
  };

  const login = (phone: string, password: string): string | null => {
    const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const found = users.find((u) => u.phone === phone.trim() && u.password === password);
    if (!found) {
      return 'Неверный телефон или пароль.';
    }
    localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(found));
    setUser(found);
    window.dispatchEvent(new Event('abc-profile-sync'));
    return null;
  };

  const logout = () => {
    localStorage.removeItem(ACTIVE_USER_KEY);
    setUser(null);
    window.dispatchEvent(new Event('abc-profile-sync'));
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
    setBookings(updated);
    window.dispatchEvent(new Event('abc-profile-sync'));
  };

  return { user, bookings, isLoaded, register, login, logout, deleteBooking };
}
