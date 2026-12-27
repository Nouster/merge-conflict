---
mot: COLON
titre: COLON
niveau: 1
voir_aussi: [PROPERTY, NESTED]
docs:
  - titre: "MDN – Glossaire : JSON"
    url: https://developer.mozilla.org/en-US/docs/Glossary/JSON
defis:
  - affirmation: "En JSON, la clé doit être entre guillemets doubles."
    reponse: vrai
    explication: "Les apostrophes ne sont pas acceptées en JSON."
    phrase: "En JSON, la clé doit être entre guillemets doubles."
  - affirmation: "{nom: 'Ada'} est un JSON valide."
    reponse: faux
    explication: "En JSON, les clés doivent être entre guillemets doubles."
    phrase: "Mettre une virgule à la place du deux-points : la virgule sépare des paires, elle ne relie pas clé et valeur."
---

## Définition

Le **deux-points** (:) sépare une clé de sa valeur dans un objet JSON ou JavaScript. Chaque paire est séparée de la suivante par une virgule.

## Analogie

Comme une étiquette et son contenu : le nom à gauche, la valeur à droite.

## En pratique

```json
{
  "nom": "Ada",
  "age": 36
}
```

## Pièges courants

- Oublier le deux-points : sans lui, le parseur signale une erreur de syntaxe.
- Mettre une virgule à la place du deux-points : la virgule sépare des paires, elle ne relie pas clé et valeur.

## À retenir

- Le deux-points sépare une clé de sa valeur.
- En JSON, la clé doit être entre guillemets doubles.
