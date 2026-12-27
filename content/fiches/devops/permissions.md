---
mot: PERMISSIONS
titre: "Permissions du jeton"
niveau: 1
voir_aussi: [BOOLEAN, INDENT, PATHS]
docs:
  - titre: "GitHub Docs – Permissions du jeton"
    url: https://docs.github.com/en/actions/reference/security/secure-use
defis:
  - affirmation: "On n'accorde au jeton que les droits nécessaires."
    reponse: vrai
    explication: "On n'ouvre que le nécessaire."
    phrase: "Moindre privilège."
  - affirmation: "Accorder tous les droits au jeton est sans conséquence."
    reponse: faux
    explication: "Les droits non cités tombent à aucun dès qu'on écrit la clé."
    phrase: "Tout autoriser « au cas où » offre ces droits à toute action appelée."
---

## Définition

La clé **permissions** fixe ce que le jeton automatique peut faire. On n'ouvre que le nécessaire.

## Analogie

Un badge qui n'ouvre que certaines portes.

## En pratique

```yaml
permissions:
  contents: read      # lecture seule
  pull-requests: write
```

## Pièges courants

- Tout autoriser « au cas où » offre ces droits à toute action appelée.
- Les droits non cités tombent à aucun dès qu'on écrit la clé.

## À retenir

- Moindre privilège.
- S'écrit par portée.
