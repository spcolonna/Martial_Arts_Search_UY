// src/app/mapa/page.tsx
'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const SchoolsMap = dynamic(
  () => import('@/components/map/SchoolsMap').then(mod => ({ default: mod.SchoolsMap })),
  { ssr: false }
);
import { getAllSchools } from '@/lib/schoolService';
import { School } from '@/types/school';
import { SearchBar, SearchFilters } from '@/components/search/SearchBar';
import { SchoolCard } from '@/components/schools/SchoolCard';

export default function MapaPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [filteredSchools, setFilteredSchools] = useState<School[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar escuelas de Firebase
  useEffect(() => {
    async function loadSchools() {
      setIsLoading(true);
      const schoolsFromFirebase = await getAllSchools();
      setSchools(schoolsFromFirebase);
      setFilteredSchools(schoolsFromFirebase);
      setIsLoading(false);
    }
    
    loadSchools();
  }, []);

  const handleSearch = (filters: SearchFilters) => {
    let results = [...schools];

    if (filters.query) {
      results = results.filter(school =>
        school.name.toLowerCase().includes(filters.query!.toLowerCase())
      );
    }

    if (filters.discipline) {
      results = results.filter(school =>
        school.disciplines.includes(filters.discipline!)
      );
    }

    if (filters.city) {
      results = results.filter(school =>
        school.city === filters.city
      );
    }

    setFilteredSchools(results);
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="mt-4 text-gray-600">Cargando mapa...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Mapa de Escuelas
        </h1>
        <p className="text-lg text-gray-600">
          Explora todas las escuelas de artes marciales en el mapa
        </p>
      </div>

      <SearchBar onSearch={handleSearch} />

      <div className="text-sm text-gray-600 mb-4">
        Mostrando {filteredSchools.length} escuela{filteredSchools.length !== 1 && 's'}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden sticky top-20">
            <SchoolsMap
              schools={filteredSchools}
              center={{ lat: -34.9011, lng: -56.1645 }}
              zoom={12}
              className="w-full h-[calc(50vh-100px)]"
            />
          </div>
        </div>

        {/* Schools List */}
        <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-200px)]">
          {filteredSchools.map((school) => (
            <div
              key={school.id}
              onClick={() => setSelectedSchool(school)}
              className={`cursor-pointer transition-all ${
                selectedSchool?.id === school.id ? 'ring-2 ring-primary-500' : ''
              }`}
            >
              <SchoolCard school={school} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
