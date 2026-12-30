---
mot: PATHS
titre: "Filtre paths"
niveau: 1
voir_aussi: [SYNTAX, ANCHOR, HOSTED]
docs:
  - titre: "GitHub Docs – Filtre paths"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "Le filtre `paths` évite des runs inutiles."
    reponse: vrai
    explication: "Il évite des runs inutiles."
    phrase: "Filtre sur les fichiers."
  - affirmation: "Un check obligatoire filtré par `paths` ne bloque jamais une PR."
    reponse: faux
    explication: "Oublier le fichier du workflow empêche de le tester."
    phrase: "Un check obligatoire filtré ainsi peut rester en attente et bloquer la PR."
---

## Définition

Le filtre **paths** ne lance un workflow que si certains fichiers ont changé. Il évite des runs inutiles.

## Analogie

Le portier qui ne laisse passer que les concernés.

## En pratique

```yaml
on:
  push:
    paths: ["src/**"]   # seulement le code
```

## Pièges courants

- Un check obligatoire filtré ainsi peut rester en attente et bloquer la PR.
- Oublier le fichier du workflow empêche de le tester.

## À retenir

- Filtre sur les fichiers.
- Motifs avec `**`.
