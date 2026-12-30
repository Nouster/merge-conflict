---
mot: NEXTJS
titre: Next.js
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Next.js
  url: https://nextjs.org/docs
defis:
- affirmation: Dans l'App Router, l'arborescence des dossiers définit les routes.
  reponse: vrai
  explication: Un composant interactif doit être déclaré comme composant client.
  phrase: Un composant interactif doit être déclaré comme composant client.
- affirmation: Un composant serveur peut utiliser useState.
  reponse: faux
  explication: Ajouter la directive use client en tête de fichier.
  phrase: 'Utiliser useState dans un composant serveur : ajouter la directive use client en tête de fichier.'
---

## Définition

Next.js est **un framework bâti sur React** qui ajoute routage par fichiers et rendu côté serveur. Il livre du HTML prêt, utile à la vitesse et au référencement.

## Analogie

Un meuble vendu pré-monté, alors que la bibliothèque seule fournit les planches.

## En pratique

```text
// fichier app/blog/page.js
export default async function Page() {
  const res = await fetch('https://exemple.com/api/posts'); // exécuté sur le serveur
  const posts = await res.json();
  return <ul>{posts.map((p) => <li key={p.id}>{p.titre}</li>)}</ul>;
}
```

## Pièges courants

- Utiliser useState dans un composant serveur : ajouter la directive use client en tête de fichier.
- Mettre un secret dans une variable NEXT_PUBLIC : elle est envoyée au navigateur.

## À retenir

- Un composant interactif doit être déclaré comme composant client.
- Les composants sont côté serveur par défaut.
