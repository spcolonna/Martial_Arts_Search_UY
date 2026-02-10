// src/app/escuelas/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { SchoolCard } from '@/components/schools/SchoolCard';
import { SearchBar, SearchFilters } from '@/components/search/SearchBar';
import { School } from '@/types/school';
import { getAllSchools } from '@/lib/schoolService';
import { MobileBannerAd } from '@/components/layout/AdSlot';

export default function EscuelasPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [filteredSchools, setFilteredSchools] = useState<School[]>([]);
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
    setIsLoading(true);
    
    // Simular delay de búsqueda
    setTimeout(() => {
      let results = [...schools];

      // Filtrar por query
      if (filters.query) {
        results = results.filter(school =>
          school.name.toLowerCase().includes(filters.query!.toLowerCase()) ||
          school.description.toLowerCase().includes(filters.query!.toLowerCase())
        );
      }

      // Filtrar por disciplina
      if (filters.discipline) {
        results = results.filter(school =>
          school.disciplines.includes(filters.discipline!)
        );
      }

      // Filtrar por ciudad
      if (filters.city) {
        results = results.filter(school =>
          school.city === filters.city
        );
      }

      setFilteredSchools(results);
      setIsLoading(false);
    }, 300);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Escuelas de Artes Marciales
        </h1>
        <p className="text-lg text-gray-600">
          Encuentra la escuela perfecta para empezar tu entrenamiento
        </p>
      </div>

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} />

      {/* Mobile Ad */}
      <MobileBannerAd adSlot="1122334455" />

      {/* Results */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">
            {filteredSchools.length} {filteredSchools.length === 1 ? 'escuela encontrada' : 'escuelas encontradas'}
          </h2>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Buscando escuelas...</p>
          </div>
        ) : filteredSchools.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-xl text-gray-600">
              No se encontraron escuelas con esos filtros
            </p>
            <button
              onClick={() => handleSearch({})}
              className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
