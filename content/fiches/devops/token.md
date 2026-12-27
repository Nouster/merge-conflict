---
mot: TOKEN
titre: "Jeton"
niveau: 1
voir_aussi: [SYNTAX, BOOLEAN, INDENT]
docs:
  - titre: "GitHub Docs – Jeton"
    url: https://docs.github.com/en/actions/concepts/security/github_token
defis:
  - affirmation: "Un jeton devrait avoir le moins de droits possible."
    reponse: vrai
    explication: "Il a une portée et une durée."
    phrase: "Secret à durée limitée."
  - affirmation: "Un jeton affiché dans un log reste sans risque."
    reponse: faux
    explication: "L'afficher dans un log revient à le publier."
    phrase: "Un jeton n'est pas anodin : qui le détient a ses droits."
---

## Définition

Un **jeton** est une chaîne secrète qui donne des droits à un programme. Il a une portée et une durée.

## Analogie

Un badge visiteur : quelques portes, une journée.

## En pratique

```yaml
env:
  GH_TOKEN: ${{ github.token }}   # jeton du job
```

## Pièges courants

- Un jeton n'est pas anodin : qui le détient a ses droits.
- L'afficher dans un log revient à le publier.

## À retenir

- Secret à durée limitée.
- Droits au plus juste.
