---
mot: PATTERN
titre: "Pattern"
niveau: 1
voir_aussi: ["SINGLE", "INTERFACE"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Un pattern de conception est une solution réutilisable à un problème fréquent."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Un pattern est une solution type"
  - affirmation: "Un pattern de conception est une bibliothèque téléchargeable."
    reponse: faux
    explication: "C'est un modèle de solution, pas un code à importer."
    phrase: "Le prendre pour une bibliothèque : c'est une idée de conception à adapter."
---

## Définition

Solution **éprouvée** à un problème de conception récurrent, réutilisable d'un projet à l'autre.

## Analogie

Comme un plan type d'appartement réutilisé dans un immeuble.

## En pratique

```text
Singleton : une seule instance partagée
Observer : notifie les abonnés d'un changement
```

## Pièges courants

- Le prendre pour une bibliothèque : c'est une idée de conception à adapter.
- En mettre partout : un problème simple n'en a pas besoin.

## À retenir

- Un pattern est une solution type
- Il s'adapte au contexte
