---
mot: JSON
titre: JSON
niveau: 1
voir_aussi: [CORPS, REST, ENDPOINT]
docs:
  - titre: MDN – Working with JSON
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON
defis:
  - affirmation: "JSON ne peut être lu que par JavaScript."
    reponse: faux
    explication: "Tous les langages le lisent."
    phrase: "Mettre des guillemets simples : JSON n'accepte que les doubles."
  - affirmation: "Spring convertit tout seul un objet Java en JSON."
    reponse: vrai
    explication: "Il utilise la bibliothèque Jackson."
    phrase: "Format texte : objets `{}` et listes `[]`."
---

## Définition

**JSON** est un **format texte d'échange** : des paires clé-valeur entre accolades. Les API web l'utilisent pour envoyer et recevoir des données.

## Analogie

Un formulaire papier lisible par tous : peu importe la langue de celui qui le remplit.

## En pratique

```json
{ "nom": "Felix", "age": 3, "vaccine": true }
```

## Pièges courants

- Mettre des guillemets simples : JSON n'accepte que les doubles.
- Laisser une virgule après le dernier élément : le texte est invalide.

## À retenir

- Format texte : objets `{}` et listes `[]`.
- Spring le fabrique avec Jackson.
