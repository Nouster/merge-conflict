---
mot: SRI
titre: Subresource Integrity
niveau: 3
voir_aussi: [NONCE, HSTS, INNERHTML]
docs:
  - titre: MDN – Subresource Integrity
    url: https://developer.mozilla.org/fr/docs/Web/Security/Subresource_Integrity
defis:
  - affirmation: "SRI empêche un CDN d'être piraté."
    reponse: faux
    explication: "Il empêche seulement le navigateur d'exécuter un fichier modifié."
    phrase: "Croire qu'il protège le CDN : il empêche seulement d'exécuter un fichier modifié."
  - affirmation: "Avec SRI, mettre à jour la bibliothèque oblige à changer l'empreinte."
    reponse: vrai
    explication: "Le nouveau fichier n'a pas la même."
    phrase: "Nouvelle version = nouvelle empreinte."
---

## Définition

**SRI** (Subresource Integrity) ajoute à une balise `<script>` ou `<link>` l'**empreinte attendue** du fichier. Si le fichier servi par le CDN a été modifié, son empreinte ne correspond plus et le navigateur **refuse de l'exécuter**.

## Analogie

Le scellé d'un pot de confiture : s'il est cassé à l'arrivée, tu ne le manges pas.

## En pratique

```html
<script src="https://cdn.exemple.net/lib@3.7.1/lib.min.js"
        integrity="sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC"
        crossorigin="anonymous"></script>
```

## Pièges courants

- Croire qu'il protège le CDN : il empêche seulement d'exécuter un fichier modifié.
- Charger une URL « dernière version » (`@latest`) : le fichier change, l'empreinte ne correspond plus.

## À retenir

- L'empreinte attendue, dans la balise.
- Fichier modifié = refusé.
- Nouvelle version = nouvelle empreinte.
