---
mot: "COMMITLINT"
titre: "commitlint"
niveau: 2
voir_aussi: [HUSKY, LINTER]
docs:
  - titre: "Documentation référence – commitlint"
    url: https://commitlint.js.org/
defis:
  - affirmation: "commitlint vérifie le style du code JavaScript."
    reponse: faux
    explication: "Il vérifie les messages."
    phrase: "Ne vérifier qu'en local."
  - affirmation: "Il suit souvent les commits conventionnels."
    reponse: vrai
    explication: "Il contrôle le message."
    phrase: "Il contrôle le message."
---

## Définition

**commitlint** vérifie que les **messages de commit** suivent une convention.

## Analogie

Le correcteur des titres avant publication.

## En pratique

```bash
npx commitlint --from HEAD~3
```

## Pièges courants

- Ne vérifier qu'en local.
- Accepter « divers » comme message.

## À retenir

- Il contrôle le message.
- Un hook ou la CI le lance.
