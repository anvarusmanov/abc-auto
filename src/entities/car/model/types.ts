export interface Car {
  id: string;
  brand: string;
  model: string;
  title: string;
  year: number;
  price: number;
  oldPrice?: number;
  monthlyPayment: number;
  bodyType: 'Седан' | 'Кроссовер' | 'Хэтчбек' | 'Универсал';
  transmission: 'Автомат' | 'Механика' | 'Робот' | 'Вариатор';
  drive: 'Передний' | 'Полный' | 'Задний';
  engine: string;
  power: number;
  fuelConsumption: string;
  isDealOfDay?: boolean;
  isUsed?: boolean;
  inStock: boolean;
}
