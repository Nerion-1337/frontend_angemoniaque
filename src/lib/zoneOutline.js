// Contour de la zone d'action d'une structure (carte 3D) : segments du bord extérieur du carré de rayon r autour de la case. Pur.
/** [[x1, z1, x2, z2, cx, cz], …] : chaque segment longe le bord d'une case du pourtour ; (cx, cz) = case dont on lit la hauteur. */
export function zoneEdges(x, y, r) {
  const out = [], lo = -r - 0.5, hi = r + 0.5;
  for (let d = -r; d <= r; d++) {
    out.push([x + d - 0.5, y + lo, x + d + 0.5, y + lo, x + d, y - r]);   // haut
    out.push([x + d - 0.5, y + hi, x + d + 0.5, y + hi, x + d, y + r]);   // bas
    out.push([x + lo, y + d - 0.5, x + lo, y + d + 0.5, x - r, y + d]);   // gauche
    out.push([x + hi, y + d - 0.5, x + hi, y + d + 0.5, x + r, y + d]);   // droite
  }
  return out;
}
