---
mot: MARKETPLACE
titre: "Marketplace"
niveau: 1
voir_aussi: [COMMENT, LABEL, SCHEDULE]
docs:
  - titre: "GitHub Docs – Marketplace"
    url: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/find-and-customize-actions
defis:
  - affirmation: "On vérifie l'auteur d'une action avant de l'adopter."
    reponse: vrai
    explication: "On vérifie l'auteur avant d'en adopter une."
    phrase: "Catalogue d'actions."
  - affirmation: "Toute action de la Marketplace a été auditée et est sûre."
    reponse: faux
    explication: "Copier la première venue expose ses secrets."
    phrase: "Une action publiée n'est pas auditée pour autant : il faut la juger."
---

## Définition

La **Marketplace** de GitHub répertorie des actions prêtes à l'emploi. On vérifie l'auteur avant d'en adopter une.

## Analogie

Une boutique d'extensions.

## En pratique

```yaml
- uses: docker/login-action@v3   # trouvée sur la Marketplace
```

## Pièges courants

- Une action publiée n'est pas auditée pour autant : il faut la juger.
- Copier la première venue expose ses secrets.

## À retenir

- Catalogue d'actions.
- Vérifier avant d'adopter.
