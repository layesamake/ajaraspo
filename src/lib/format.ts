export function slugify(texte: string) {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function listeAuteurs(auteurs: string[]) {
  if (auteurs.length <= 1) return auteurs[0] ?? '';
  return `${auteurs.slice(0, -1).join(', ')} et ${auteurs[auteurs.length - 1]}`;
}

export function pages(debut: number, fin: number | null) {
  return fin && fin !== debut ? `p. ${debut}-${fin}` : `p. ${debut}`;
}

export function annee(date: string) {
  return date.slice(0, 4);
}
