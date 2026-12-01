/* Temporada navideña — fechas compartidas por el modal y la decoración.
   Fuera de estas fechas no se muestra nada (no hace falta quitar código).
   Para probar fuera de fecha: agregar ?navidad=1 a la URL. */

export const SEASON = {
  START: '2026-11-30T00:00:00-05:00', // desde (hora Panamá)
  END:   '2027-01-01T00:00:00-05:00', // hasta, no incluido → se apaga el 1 de enero
};

export function isForced() {
  try {
    return new URLSearchParams(window.location.search).get('navidad') === '1';
  } catch {
    return false;
  }
}

export function inSeason() {
  if (isForced()) return true;
  const now = Date.now();
  return now >= Date.parse(SEASON.START) && now < Date.parse(SEASON.END);
}
