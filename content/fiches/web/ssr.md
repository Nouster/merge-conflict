---
mot: SSR
titre: "Rendu côté serveur"
niveau: 3
voir_aussi: [SWR]
docs:
  - titre: "MDN – Glossaire : SSR"
    url: https://developer.mozilla.org/en-US/docs/Glossary/SSR
defis:
  - affirmation: "Le SSR envoie au navigateur un HTML déjà rempli, prêt à afficher."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Le SSR envoie au navigateur un HTML déjà rempli, prêt à afficher."
    phrase: "Le SSR envoie au navigateur un HTML déjà rempli, prêt à afficher."
  - affirmation: "Le SSR n'envoie jamais de HTML au navigateur, seulement du JSON."
    reponse: faux
    explication: "Il envoie bien du HTML complet ; le JSON est typique d'une API, pas d'un rendu SSR."
    phrase: "Penser que le SSR supprime tout JavaScript : le client a encore besoin de JS pour l'interactivité (hydratation)."
---

## Définition

Le **SSR** (rendu côté serveur) est la production du HTML d'une page par le serveur, au moment de la requête. Le navigateur reçoit ainsi un contenu affichable avant l'exécution de JavaScript.

## Analogie

Un traiteur qui livre des plats déjà cuisinés, plutôt que des ingrédients à cuisiner chez soi.

## En pratique

```html
<main>
  <h1>Produit 42</h1>
  <p>Prix : 19 €</p>
</main>
```

## Pièges courants

- Penser que le SSR supprime tout JavaScript : le client a encore besoin de JS pour l'interactivité (hydratation).
- Confondre SSR et génération statique : le SSR produit le HTML à chaque requête, la génération statique une seule fois au build.

## À retenir

- Le SSR envoie au navigateur un HTML déjà rempli, prêt à afficher.
- Le SSR charge davantage le serveur qu'un site statique servi tel quel.
