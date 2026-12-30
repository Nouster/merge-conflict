---
mot: TOKEN
titre: "Token"
niveau: 3
voir_aussi: [ENV, SCANNER, ACCESS, SESSION]
docs:
  - titre: "SonarQube – Managing tokens"
    url: https://docs.sonarsource.com/sonarqube-server/latest/user-guide/managing-tokens/
defis:
  - affirmation: "Un jeton peut être révoqué sans changer le mot de passe."
    reponse: vrai
    explication: "Il suffit de le révoquer : le mot de passe du compte reste le même."
    phrase: "Un jeton qui a fuité se révoque immédiatement."
  - affirmation: "On peut ranger un jeton dans le dépôt Git."
    reponse: faux
    explication: "Il reste dans l'historique et fuit."
    phrase: "Écrire le jeton en dur dans le dépôt ou dans un script de test."
---

## Définition

Un **token** est un **jeton secret qui authentifie un outil à la place d'un mot de passe**. On peut limiter ses droits, lui donner une date d'expiration et le révoquer seul.

## Analogie

Un badge visiteur : il ouvre certaines portes, pour un temps, et on le désactive sans changer les serrures.

## En pratique

```yaml
# le secret vient du coffre de la CI, jamais du dépôt
- run: mvn verify sonar:sonar
  env:
    SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
```

## Pièges courants

- Écrire le jeton en dur dans le dépôt ou dans un script de test.
- Partager un seul jeton à tous les projets, avec tous les droits.

## À retenir

- Un jeton remplace le mot de passe pour les outils.
- Un jeton qui a fuité se révoque immédiatement.
