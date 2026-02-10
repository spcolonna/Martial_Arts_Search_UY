// src/app/disciplinas/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { DISCIPLINES } from '@/types/school';
import { getAllSchools } from '@/lib/schoolService';
import { SchoolCard } from '@/components/schools/SchoolCard';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return DISCIPLINES.map((discipline) => ({
    slug: discipline.slug,
  }));
}

export default async function DisciplinaPage({ params }: PageProps) {
  const discipline = DISCIPLINES.find(d => d.slug === params.slug);

  if (!discipline) {
    notFound();
  }

  const allSchools = await getAllSchools();
  const schools = allSchools.filter(school =>
    school.disciplines.includes(discipline.slug)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-8">
        <div className="text-8xl mb-4">{discipline.icon}</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {discipline.name}
        </h1>
        {discipline.description && (
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {discipline.description}
          </p>
        )}
      </div>

      {/* Schools */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">
          {schools.length} {schools.length === 1 ? 'escuela' : 'escuelas'} de {discipline.name}
        </h2>

        {schools.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-xl text-gray-600">
              No hay escuelas registradas para esta disciplina aún
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
