---
mot: OWASP
titre: OWASP
niveau: 1
voir_aussi: [FAILLE, AUTHENTIFIER]
docs:
  - titre: OWASP Top 10
    url: https://owasp.org/Top10/fr/
defis:
  - affirmation: "Le Top 10 OWASP est la liste complète de toutes les failles possibles."
    reponse: faux
    explication: "C'est un classement des risques les plus courants, pas une liste exhaustive."
    phrase: "Croire que le Top 10 liste toutes les failles : c'est un classement des plus courantes."
  - affirmation: "Le contrôle d'accès défaillant est en tête du Top 10 OWASP."
    reponse: vrai
    explication: "Il y est premier depuis l'édition 2021."
    phrase: "Le contrôle d'accès défaillant est premier."
---

## Définition

L'**OWASP** (Open Worldwide Application Security Project) est une fondation ouverte qui publie des guides gratuits sur la sécurité des applications. Son **Top 10** classe les familles de risques web les plus fréquentes ; c'est la référence pour savoir par où commencer.

## Analogie

Le palmarès des causes d'accidents de la route : il ne liste pas tout, mais il dit où porter l'effort d'abord.

## En pratique

```json
{
  "A01": "Contrôle d'accès défaillant",
  "A02": "Défaillances cryptographiques",
  "A03": "Injection",
  "A07": "Identification et authentification de mauvaise qualité"
}
```

## Pièges courants

- Croire que le Top 10 liste toutes les failles : c'est un classement des plus courantes.
- Le lire sans ses « cheat sheets » : ce sont elles qui donnent les parades concrètes.

## À retenir

- Une fondation ouverte, des guides gratuits.
- Le contrôle d'accès défaillant est premier.
