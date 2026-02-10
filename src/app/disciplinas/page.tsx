// src/app/disciplinas/page.tsx
import Link from 'next/link';
import { DISCIPLINES } from '@/types/school';

export default function DisciplinasPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Disciplinas de Artes Marciales
        </h1>
        <p className="text-lg text-gray-600">
          Explora las diferentes artes marciales disponibles en Uruguay
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DISCIPLINES.map((discipline) => (
          <Link
            key={discipline.id}
            href={`/disciplinas/${discipline.slug}`}
            className="bg-white hover:shadow-xl transition-shadow duration-300 rounded-lg shadow-md p-8 group"
          >
            <div className="text-center">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                {discipline.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                {discipline.name}
              </h2>
              {discipline.description && (
                <p className="text-gray-600">
                  {discipline.description}
                </p>
              )}
              <div className="mt-6 text-primary-600 font-medium group-hover:text-primary-700">
                Ver escuelas →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
