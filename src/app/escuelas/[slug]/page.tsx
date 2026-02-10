// src/app/escuelas/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getSchoolBySlug, getAllSchools } from '@/lib/schoolService';
import { MapPin, Phone, Mail, Globe, Instagram, Facebook, Clock, DollarSign, Users } from 'lucide-react';
import dynamic from 'next/dynamic';

const SchoolsMap = dynamic(
  () => import('@/components/map/SchoolsMap').then(mod => ({ default: mod.SchoolsMap })),
  { ssr: false }
);

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const schools = await getAllSchools();
  return schools.map((school) => ({
    slug: school.slug,
  }));
}

export default async function SchoolDetailPage({ params }: PageProps) {
  const school = await getSchoolBySlug(params.slug);

  if (!school) {
    notFound();
  }

  const DAYS_ORDER = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

const scheduleEntries: [string, string[]][] = DAYS_ORDER
  .filter(day => school.schedule?.[day])
  .map(day => [day, school.schedule![day]]) as [string, string[]][];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {school.name}
        </h1>
        <div className="flex flex-wrap gap-2">
          {school.disciplines.map((discipline, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
            >
              {discipline}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Sobre la Escuela</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {school.description}
            </p>
          </section>

          {/* Schedule */}
          {school.schedule && (
            <section className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6" />
                Horarios
              </h2>
              <div className="space-y-3">
                {scheduleEntries.map(([day, hours]) => (
                  <div key={day} className="flex justify-between items-start border-b border-gray-100 pb-2">
                    <span className="font-medium text-gray-900">{day}</span>
                    <div className="text-right">
                      {(hours as string[]).map((hour, i) => (
                        <div key={i} className="text-gray-600">{hour}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Map */}
          <section className="bg-white rounded-lg shadow p-6 relative z-10">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-6 h-6" />
              Ubicación
            </h2>
            <p className="text-gray-600 mb-4">{school.address}, {school.city}</p>
            <div className="rounded-lg overflow-hidden">
              <SchoolsMap
                schools={[school]}
                center={{ lat: school.latitude, lng: school.longitude }}
                zoom={15}
                className="w-full h-[400px]"
              />
            </div>
          </section>
        </div>

        {/* Right Column - Contact & Info */}
        <div className="space-y-6">
          {/* Price */}
          {school.priceRange && (
            <div className="bg-primary-50 border-2 border-primary-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-lg">Precios</h3>
              </div>
              <p className="text-2xl font-bold text-primary-600">
                ${school.priceRange}
              </p>
              <p className="text-sm text-gray-600 mt-1">por mes</p>
            </div>
          )}

          {/* Contact */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold text-lg mb-4">Contacto</h3>
            <div className="space-y-3">
              {school.phone && (
                <a
                  href={`tel:${school.phone}`}
                  className="flex items-center gap-3 text-gray-700 hover:text-primary-600 transition"
                >
                  <Phone className="w-5 h-5" />
                  <span>{school.phone}</span>
                </a>
              )}
              {school.whatsapp && (
                <a
                  href={`https://wa.me/${school.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-700 hover:text-green-600 transition"
                >
                  <Phone className="w-5 h-5" />
                  <span>WhatsApp</span>
                </a>
              )}
              {school.email && (
                <a
                  href={`mailto:${school.email}`}
                  className="flex items-center gap-3 text-gray-700 hover:text-primary-600 transition"
                >
                  <Mail className="w-5 h-5" />
                  <span>{school.email}</span>
                </a>
              )}
              {school.website && (
                <a
                  href={`https://${school.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-700 hover:text-primary-600 transition"
                >
                  <Globe className="w-5 h-5" />
                  <span>Sitio Web</span>
                </a>
              )}
              {school.instagram && (
                <a
                  href={`https://instagram.com/${school.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-700 hover:text-pink-600 transition"
                >
                  <Instagram className="w-5 h-5" />
                  <span>{school.instagram}</span>
                </a>
              )}
              {school.facebook && (
                <a
                  href={`https://facebook.com/${school.facebook}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition"
                >
                  <Facebook className="w-5 h-5" />
                  <span>Facebook</span>
                </a>
              )}
            </div>
          </div>

          {/* Age Groups */}
          {school.ageGroups && school.ageGroups.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5" />
                <h3 className="font-bold">Edades</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {school.ageGroups.map((age, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm capitalize"
                  >
                    {age}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Amenities */}
          {school.amenities && school.amenities.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold mb-3">Facilidades</h3>
              <ul className="space-y-2">
                {school.amenities.map((amenity, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <span className="w-2 h-2 bg-primary-600 rounded-full"></span>
                    <span className="capitalize">{amenity.replace('_', ' ')}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
