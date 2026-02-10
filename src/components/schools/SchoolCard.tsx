// src/components/schools/SchoolCard.tsx
import Link from 'next/link';
import { School } from '@/types/school';
import { MapPin, Phone, Clock } from 'lucide-react';

interface SchoolCardProps {
  school: School;
  showDistance?: boolean;
  distance?: number;
}

export function SchoolCard({ school, showDistance, distance }: SchoolCardProps) {
  return (
    <Link href={`/escuelas/${school.slug}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-2xl card-shadow transition-all duration-300 overflow-hidden h-full border border-gray-100 hover:border-primary-200">
        {/* Image */}
        {school.logo ? (
          <div className="h-48 overflow-hidden">
            <img
              src={school.logo}
              alt={school.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ) : (
          <div className="h-48 bg-gradient-martial flex items-center justify-center">
            <span className="text-7xl animate-pulse">🥋</span>
          </div>
        )}

        {/* Content */}
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-primary-600 transition">
            {school.name}
          </h3>

          {/* Location */}
          <div className="flex items-start gap-2 text-gray-600 text-sm mb-3">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-500" />
            <span>{school.address}, {school.city}</span>
          </div>

          {/* Distance */}
          {showDistance && distance !== undefined && (
            <div className="text-primary-600 font-semibold text-sm mb-3 flex items-center gap-1">
              <span className="text-lg">📍</span>
              <span>A {distance.toFixed(1)} km de ti</span>
            </div>
          )}

          {/* Disciplines */}
          <div className="flex flex-wrap gap-2 mb-3">
            {school.disciplines.slice(0, 3).map((discipline, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium border border-primary-200"
              >
                {discipline}
              </span>
            ))}
            {school.disciplines.length > 3 && (
              <span className="px-3 py-1 bg-accent-50 text-accent-700 rounded-full text-xs font-medium border border-accent-200">
                +{school.disciplines.length - 3}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="space-y-2 text-sm text-gray-600">
            {school.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary-500" />
                <span>{school.phone}</span>
              </div>
            )}
            {school.schedule && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary-500" />
                <span>Ver horarios</span>
              </div>
            )}
          </div>

          {/* Price */}
          {school.priceRange && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <span className="text-primary-600 font-bold text-lg">
                ${school.priceRange}
              </span>
              <span className="text-gray-500 text-sm ml-1">/mes</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}