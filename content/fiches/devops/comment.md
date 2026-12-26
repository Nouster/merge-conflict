---
mot: COMMENT
titre: "Commentaire"
niveau: 1
voir_aussi: [MACOS, SETUP, WINDOWS]
docs:
  - titre: "yaml.org – Commentaire"
    url: https://yaml.org/spec/1.2.2/
defis:
  - affirmation: "Un bon commentaire explique pourquoi."
    reponse: vrai
    explication: "Il explique au lecteur une intention."
    phrase: "Ignoré par la machine."
  - affirmation: "Un commentaire périmé est sans conséquence."
    reponse: faux
    explication: "Commenter un secret ne le cache pas."
    phrase: "Un commentaire périmé est pire que rien : il induit en erreur."
---

## Définition

Un **commentaire** est un texte ignoré à l'exécution. Il explique au lecteur une intention.

## Analogie

Un post-it collé sur la recette.

## En pratique

```yaml
# Node 22 : la prod tourne dessus
node-version: 22
```

## Pièges courants

- Un commentaire périmé est pire que rien : il induit en erreur.
- Commenter un secret ne le cache pas.

## À retenir

- Ignoré par la machine.
- Il dit pourquoi.
