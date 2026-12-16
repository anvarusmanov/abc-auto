import { Suspense } from 'react';
import { CarDetailView } from '@/views/car-detail';

async function CarDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CarDetailView carId={id} />;
}

export default function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16 text-sm text-gray-500">Загрузка автомобиля...</div>}>
      <CarDetailContent params={params} />
    </Suspense>
  );
}
