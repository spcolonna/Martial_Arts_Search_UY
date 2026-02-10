// src/lib/schoolService.ts
import { db } from './firebase';
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where,
  orderBy,
  limit as limitQuery
} from 'firebase/firestore';
import { School } from '@/types/school';

const SCHOOLS_COLLECTION = 'schools';

/**
 * Obtener todas las escuelas
 */
export async function getAllSchools(): Promise<School[]> {
  try {
    const schoolsRef = collection(db, SCHOOLS_COLLECTION);
    const snapshot = await getDocs(schoolsRef);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as School));
  } catch (error) {
    console.error('Error fetching schools:', error);
    return [];
  }
}

/**
 * Obtener una escuela por ID
 */
export async function getSchoolById(id: string): Promise<School | null> {
  try {
    const schoolRef = doc(db, SCHOOLS_COLLECTION, id);
    const snapshot = await getDoc(schoolRef);
    
    if (!snapshot.exists()) {
      return null;
    }
    
    return {
      id: snapshot.id,
      ...snapshot.data()
    } as School;
  } catch (error) {
    console.error('Error fetching school:', error);
    return null;
  }
}

/**
 * Obtener una escuela por slug
 */
export async function getSchoolBySlug(slug: string): Promise<School | null> {
  try {
    const schoolsRef = collection(db, SCHOOLS_COLLECTION);
    const q = query(schoolsRef, where('slug', '==', slug), limitQuery(1));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      return null;
    }
    
    const doc = snapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data()
    } as School;
  } catch (error) {
    console.error('Error fetching school by slug:', error);
    return null;
  }
}

/**
 * Buscar escuelas por disciplina
 */
export async function getSchoolsByDiscipline(discipline: string): Promise<School[]> {
  try {
    const schoolsRef = collection(db, SCHOOLS_COLLECTION);
    const q = query(
      schoolsRef, 
      where('disciplines', 'array-contains', discipline)
    );
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as School));
  } catch (error) {
    console.error('Error fetching schools by discipline:', error);
    return [];
  }
}

/**
 * Buscar escuelas por ciudad
 */
export async function getSchoolsByCity(city: string): Promise<School[]> {
  try {
    const schoolsRef = collection(db, SCHOOLS_COLLECTION);
    const q = query(schoolsRef, where('city', '==', city));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as School));
  } catch (error) {
    console.error('Error fetching schools by city:', error);
    return [];
  }
}

/**
 * Calcular distancia entre dos puntos (Haversine)
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radio de la Tierra en km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Filtrar escuelas por proximidad
 */
export function filterSchoolsByDistance(
  schools: School[],
  userLat: number,
  userLng: number,
  maxDistance: number = 50 // km
): School[] {
  return schools
    .map(school => ({
      ...school,
      distance: calculateDistance(userLat, userLng, school.latitude, school.longitude)
    }))
    .filter(school => school.distance <= maxDistance)
    .sort((a, b) => a.distance - b.distance);
}
