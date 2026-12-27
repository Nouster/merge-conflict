---
mot: "TAG"
titre: "Étiquette"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une étiquette d'image peut être déplacée, un digest non."
    reponse: vrai
    explication: "Reproductible."
    phrase: "Immuable."
  - affirmation: "`latest` garantit la même image."
    reponse: faux
    explication: "Elle bouge."
    phrase: "Déployer `latest`."
---

## Définition

Une **étiquette** **nomme une version** précise.

## Analogie

Une étiquette sur un bocal.

## En Java

```java
class Tags2 { String image = "api:1.4.2"; }
```

## Pièges courants

- Déployer `latest`.
- Réécrire un tag publié.

## À retenir

- Immuable.
- Version sémantique.
