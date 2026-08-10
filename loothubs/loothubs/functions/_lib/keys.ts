// Génération et hachage des clés d'accès (licences).
// Une clé n'est JAMAIS stockée en clair : seule son empreinte SHA-256 l'est,
// afin qu'une fuite de la base de données ne permette pas de retrouver les clés.

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sans 0/O/1/I pour éviter les confusions
const GROUP_LENGTH = 4;
const GROUP_COUNT = 4;

export function generateKey(): string {
  const groups: string[] = [];
  for (let g = 0; g < GROUP_COUNT; g++) {
    const bytes = crypto.getRandomValues(new Uint8Array(GROUP_LENGTH));
    let group = "";
    for (let i = 0; i < GROUP_LENGTH; i++) {
      group += ALPHABET[bytes[i] % ALPHABET.length];
    }
    groups.push(group);
  }
  return groups.join("-");
}

export async function hashKey(key: string): Promise<string> {
  const normalized = key.trim().toUpperCase();
  const data = new TextEncoder().encode(normalized);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function previewOf(key: string): string {
  const normalized = key.trim().toUpperCase();
  return normalized.slice(-4);
}
