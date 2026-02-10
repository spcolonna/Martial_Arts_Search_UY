// src/components/map/SchoolsMap.tsx
'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import { School } from '@/types/school';
import Link from 'next/link';

interface SchoolsMapProps {
  schools: School[];
  center?: { lat: number; lng: number };
  zoom?: number;
  className?: string;
}

// Corregir el problema de iconos por defecto de Leaflet
const createCustomIcon = (isSelected: boolean) => {
  return new Icon({
    iconUrl: isSelected 
      ? 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png'
      : 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

export function SchoolsMap({ 
  schools, 
  center = { lat: -34.9011, lng: -56.1645 }, // Montevideo por defecto
  zoom = 12,
  className = 'w-full h-[600px]'
}: SchoolsMapProps) {
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={`${className} bg-gray-100 flex items-center justify-center rounded-lg`}>
        <p className="text-gray-600">Cargando mapa...</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        scrollWheelZoom={false}
        dragging={false}
        touchZoom={false}
        style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}
      >
        {/* Mapa base de OpenStreetMap - GRATIS */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {schools.map((school) => (
          <Marker
            key={school.id}
            position={[school.latitude, school.longitude]}
            icon={createCustomIcon(selectedSchool?.id === school.id)}
            eventHandlers={{
              click: () => setSelectedSchool(school),
            }}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-base mb-1">
                  {school.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  {school.address}
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {school.disciplines.slice(0, 2).map((discipline, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs"
                    >
                      {discipline}
                    </span>
                  ))}
                </div>
                <Link 
                  href={`/escuelas/${school.slug}`}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Ver detalles →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
