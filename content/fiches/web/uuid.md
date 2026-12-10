---
mot: UUID
titre: UUID
niveau: 2
voir_aussi: [IDENTIFIANT, SLUG, URL]
docs:
  - titre: "MDN – Glossaire : UUID"
    url: https://developer.mozilla.org/fr/docs/Glossary/UUID
defis:
  - affirmation: "Un UUID se génère en demandant le suivant à la base."
    reponse: faux
    explication: "Chacun le tire seul, sans coordination."
    phrase: "Chacun génère son UUID seul, sans coordination."
  - affirmation: "Un UUID n'aide pas à deviner les autres identifiants."
    reponse: vrai
    explication: "Contrairement à 41, 42, 43…"
    phrase: "Un UUID n'aide pas à deviner les autres identifiants."
---

## Définition

Un **UUID** (identifiant universel unique) est un nombre de 128 bits écrit en hexadécimal : `550e8400-e29b-41d4-a716-446655440000`. Chacun peut en **générer un seul**, sans demander à personne : les collisions sont si improbables qu'on les ignore.

## Analogie

Un numéro de série tiré au hasard sur un billet de loterie géant.

## En pratique

```javascript
const id = crypto.randomUUID();
console.log(id);   // par exemple "3b241101-e2bb-4255-8caf-4136c566a962"
```

## Pièges courants

- Croire qu'un UUID suffit à protéger une donnée : il faut quand même vérifier les droits.
- Trier par UUID en pensant obtenir l'ordre de création.

## À retenir

- Chacun génère son UUID seul, sans coordination.
- Un UUID n'aide pas à deviner les autres identifiants.
