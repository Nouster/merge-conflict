---
mot: "CODEQL"
titre: "CodeQL"
niveau: 3
voir_aussi: [SAST, ECOSYSTEM]
docs:
  - titre: "Documentation GitHub – CodeQL"
    url: https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning-with-codeql
defis:
  - affirmation: "CodeQL corrige les failles tout seul."
    reponse: faux
    explication: "Il les signale."
    phrase: "Ignorer les langages non analysés."
  - affirmation: "Une action officielle l'intègre."
    reponse: vrai
    explication: "Il construit une base puis la requête."
    phrase: "Il construit une base puis la requête."
---

## Définition

**CodeQL** **interroge le code comme des données** pour trouver des failles.

## Analogie

Une requête SQL sur son programme.

## En pratique

```bash
codeql database create db --language=java
```

## Pièges courants

- Ignorer les langages non analysés.
- Fermer les alertes sans les lire.

## À retenir

- Il construit une base puis la requête.
- L'analyse remonte en alertes.
