---
mot: DEPENDABOT
titre: Dependabot
niveau: 3
voir_aussi: [SCA, CVE, LOCKFILE]
docs:
  - titre: GitHub – Dependabot
    url: https://docs.github.com/fr/code-security/dependabot
defis:
  - affirmation: "Dependabot fusionne seul ses mises à jour."
    reponse: faux
    explication: "Il ouvre des pull requests à relire."
    phrase: "Dependabot ouvre des pull requests, il ne fusionne pas seul."
  - affirmation: "Dependabot peut grouper les mises à jour pour limiter le bruit."
    reponse: vrai
    explication: "Une pull request par lot."
    phrase: "Il peut grouper les mises à jour pour limiter le bruit."
---

## Définition

**Dependabot** est le robot de GitHub qui **surveille** les dépendances : il signale celles touchées par une **faille connue** et ouvre des **pull requests** de mise à jour. Les tests de l'intégration continue disent si la nouvelle version casse quelque chose. Renovate fait le même travail sur d'autres plateformes.

## Analogie

Un majordome qui prévient quand un aliment du frigo est rappelé, et en propose un neuf.

## En pratique

```yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    groups:
      dependances-dev:
        dependency-type: development
```

## Pièges courants

- Fusionner ses pull requests sans tests.
- Ignorer ses alertes pendant des mois parce qu'elles sont nombreuses.

## À retenir

- Dependabot ouvre des pull requests, il ne fusionne pas seul.
- Il peut grouper les mises à jour pour limiter le bruit.
