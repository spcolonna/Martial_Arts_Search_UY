// src/components/layout/Footer.tsx
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              🥋 Artes Marciales UY
            </h3>
            <p className="text-sm">
              Tu directorio completo de escuelas de artes marciales en Uruguay.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/escuelas" className="hover:text-white transition">
                  Buscar Escuelas
                </Link>
              </li>
              <li>
                <Link href="/disciplinas" className="hover:text-white transition">
                  Disciplinas
                </Link>
              </li>
              <li>
                <Link href="/mapa" className="hover:text-white transition">
                  Mapa
                </Link>
              </li>
            </ul>
          </div>

          {/* Disciplines */}
          <div>
            <h4 className="text-white font-semibold mb-4">Disciplinas Populares</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/disciplinas/karate" className="hover:text-white transition">
                  Karate
                </Link>
              </li>
              <li>
                <Link href="/disciplinas/judo" className="hover:text-white transition">
                  Judo
                </Link>
              </li>
              <li>
                <Link href="/disciplinas/taekwondo" className="hover:text-white transition">
                  Taekwondo
                </Link>
              </li>
              <li>
                <Link href="/disciplinas/jiu-jitsu" className="hover:text-white transition">
                  Jiu-Jitsu
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <p className="text-sm">
              ¿Tienes una escuela de artes marciales?
            </p>
            <a 
              href="mailto:contacto@artesmarcialesuy.com" 
              className="text-primary-400 hover:text-primary-300 text-sm transition"
            >
              contacto@artesmarcialesuy.com
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Artes Marciales UY. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
