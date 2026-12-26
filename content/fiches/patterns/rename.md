---
mot: "RENAME"
titre: "Renommer"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "PREMATURE"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Renommer ne change pas le comportement du programme."
    reponse: vrai
    explication: "C'est un refactoring."
    phrase: "Un bon nom évite un commentaire."
  - affirmation: "Renommer une API publiée est toujours sans risque."
    reponse: faux
    explication: "Le code des autres peut casser."
    phrase: "Renommer à la main et oublier des références."
---

## Définition

**Renommer** est le refactoring qui remplace un nom pour qu'il **dise l'intention**. Le comportement ne change pas.

## Analogie

Changer l'étiquette d'un bocal pour qu'on sache ce qu'il contient.

## En Java

```java
class Timer {
    int elapsedDays;   // avant : int d;
}
```

## Pièges courants

- Renommer à la main et oublier des références.
- Renommer une API publique sans prévenir ses utilisateurs.

## À retenir

- Un bon nom évite un commentaire.
- L'IDE renomme en toute sécurité.
