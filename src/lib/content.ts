// Couche d'accès aux contenus.
// Étape 1 : les données viennent de src/data/*.json.
// Étape 2 : ces fonctions interrogeront Sanity, sans changer les pages.
import raw from '../data/publications.json';
import { slugify } from './format';

export interface Personne {
  nom: string;
  titres?: string[];
}

export interface LigneSommaire {
  titre: string;
  auteurs: string[];
  page: number;
  resume?: string;
  motsCles?: string[];
  pdf?: string | null;
}

export interface PublicationBrute {
  numero: number;
  periode: string;
  dateParution: string;
  theme: string | null;
  couverture: string | null;
  isbn: string | null;
  pdf: string | null;
  enVente: boolean;
  prix: number | null;
  directeur: Personne | null;
  comiteScientifique: { coordonnateur: string; membres: string[] } | null;
  comiteRedaction: string[];
  secretariat: string[];
  partenaire?: string;
  sommaire: LigneSommaire[];
}

export interface Article extends LigneSommaire {
  slug: string;
  pageFin: number | null;
  ordre: number;
  publication: Publication;
}

export interface Publication extends PublicationBrute {
  slug: string;
  articles: Article[];
}

export interface Auteur {
  slug: string;
  nom: string;
  articles: Article[];
}

let cache: Publication[] | null = null;

export function getPublications(): Publication[] {
  if (cache) return cache;
  const publications = (raw as PublicationBrute[])
    .map((p) => {
      const pub: Publication = { ...p, slug: `n${p.numero}`, articles: [] };
      const lignes = [...p.sommaire].sort((a, b) => a.page - b.page);
      pub.articles = lignes.map((l, i) => ({
        ...l,
        ordre: i + 1,
        pageFin: lignes[i + 1] ? Math.max(l.page, lignes[i + 1].page - 1) : null,
        slug: `n${p.numero}-${raccourcir(slugify(l.titre), 70)}`,
        publication: pub,
      }));
      return pub;
    })
    .sort((a, b) => b.numero - a.numero);
  cache = publications;
  return publications;
}

export function getPublication(slug: string) {
  return getPublications().find((p) => p.slug === slug);
}

export function getArticles(): Article[] {
  return getPublications().flatMap((p) => p.articles);
}

export function getAuteurs(): Auteur[] {
  const map = new Map<string, Auteur>();
  for (const article of getArticles()) {
    for (const nom of article.auteurs) {
      const slug = slugify(nom);
      const auteur = map.get(slug) ?? { slug, nom, articles: [] };
      auteur.articles.push(article);
      map.set(slug, auteur);
    }
  }
  return [...map.values()].sort((a, b) => nomDeFamille(a.nom).localeCompare(nomDeFamille(b.nom), 'fr'));
}

/** Nom de famille = mots en capitales (convention de la revue : « Prénom NOM »). */
export function nomDeFamille(nom: string) {
  const mots = nom.split(/\s+/);
  const majuscules = mots.filter((m) => m.length > 1 && m === m.toUpperCase());
  return (majuscules.length ? majuscules : mots.slice(-1)).join(' ');
}

export function prenoms(nom: string) {
  const famille = nomDeFamille(nom);
  return nom.replace(famille, '').trim();
}

function raccourcir(slug: string, max: number) {
  if (slug.length <= max) return slug;
  const coupe = slug.slice(0, max + 1);
  return coupe.slice(0, coupe.lastIndexOf('-'));
}
