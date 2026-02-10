// src/app/page.tsx
import Link from 'next/link';
import { Search, MapPin, Target, Users } from 'lucide-react';
import { DISCIPLINES } from '@/types/school';

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-50/50 to-transparent rounded-2xl"></div>
        <div className="relative">
          <div className="text-6xl mb-6 animate-pulse">🥋</div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Encuentra tu Escuela de Artes Marciales
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            El directorio más completo de dojos y escuelas de artes marciales en Uruguay.
            Descubre dónde entrenar cerca de ti.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/escuelas"
              className="bg-gradient-martial hover:opacity-90 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 flex items-center gap-2 glow-on-hover shadow-lg"
            >
              <Search className="w-5 h-5" />
              Buscar Escuelas
            </Link>
            <Link
              href="/mapa"
              className="bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              <MapPin className="w-5 h-5" />
              Ver en Mapa
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center p-8 bg-white rounded-xl card-shadow hover:scale-105 transition-transform duration-300">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Search className="w-10 h-10 text-primary-600" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-gray-900">Búsqueda Fácil</h3>
          <p className="text-gray-600">
            Filtra por disciplina, ubicación y encuentra la escuela perfecta para ti.
          </p>
        </div>
        <div className="text-center p-8 bg-white rounded-xl card-shadow hover:scale-105 transition-transform duration-300">
          <div className="w-20 h-20 bg-gradient-to-br from-accent-100 to-accent-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <MapPin className="w-10 h-10 text-accent-600" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-gray-900">Mapa Interactivo</h3>
          <p className="text-gray-600">
            Visualiza todas las escuelas en un mapa y encuentra las más cercanas.
          </p>
        </div>
        <div className="text-center p-8 bg-white rounded-xl card-shadow hover:scale-105 transition-transform duration-300">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Target className="w-10 h-10 text-primary-600" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-gray-900">Info Completa</h3>
          <p className="text-gray-600">
            Horarios, precios, disciplinas y contacto directo con cada escuela.
          </p>
        </div>
      </section>

      {/* Disciplines */}
      <section>
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Explora por Disciplina
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {DISCIPLINES.map((discipline) => (
            <Link
              key={discipline.id}
              href={`/disciplinas/${discipline.slug}`}
              className="bg-white hover:bg-primary-50 border-2 border-gray-200 hover:border-primary-400 rounded-xl p-6 text-center transition-all duration-200 card-shadow hover:scale-105"
            >
              <div className="text-5xl mb-3 transform hover:scale-110 transition-transform">{discipline.icon}</div>
              <h3 className="font-bold text-gray-900">{discipline.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-martial text-white rounded-2xl p-12 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="transform hover:scale-110 transition-transform">
            <div className="text-6xl font-bold mb-2">50+</div>
            <div className="text-white/80 text-lg">Escuelas Registradas</div>
          </div>
          <div className="transform hover:scale-110 transition-transform">
            <div className="text-6xl font-bold mb-2">10+</div>
            <div className="text-white/80 text-lg">Disciplinas</div>
          </div>
          <div className="transform hover:scale-110 transition-transform">
            <div className="text-6xl font-bold mb-2">19</div>
            <div className="text-white/80 text-lg">Departamentos</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 bg-white rounded-2xl shadow-lg">
        <h2 className="text-4xl font-bold mb-4 text-gray-900">
          ¿Tienes una Escuela de Artes Marciales?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Únete a nuestro directorio y llega a más alumnos
        </p>
        <a
          href="mailto:contacto@artesmarcialesuy.com"
          className="bg-gradient-gold hover:opacity-90 text-white font-semibold px-10 py-4 rounded-lg transition-all duration-200 inline-block shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Registra tu Escuela
        </a>
      </section>
    </div>
  );
}
