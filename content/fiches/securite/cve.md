---
mot: CVE
titre: CVE
niveau: 2
voir_aussi: [AUTORISATION, BCRYPT]
docs:
  - titre: CVE Program
    url: https://www.cve.org/
defis:
  - affirmation: "Une dépendance sans CVE connue est forcément sûre."
    reponse: faux
    explication: "Une faille peut exister sans avoir encore été découverte ou publiée."
    phrase: "Croire qu'une dépendance sans CVE est sûre : une faille peut ne pas encore être publiée."
  - affirmation: "Un outil comme npm audit compare les dépendances aux CVE publiées."
    reponse: vrai
    explication: "Il signale les versions touchées."
    phrase: "`npm audit` et Dependabot comparent tes dépendances aux CVE."
---

## Définition

Un **CVE** (Common Vulnerabilities and Exposures) est un **identifiant public** attribué à une faille connue, comme `CVE-2021-44228` pour Log4Shell. Il permet à tout le monde de parler de la même faille, et aux outils de vérifier si une dépendance est touchée.

## Analogie

Le numéro de rappel d'un modèle de voiture défectueux : chaque garage sait de quel défaut on parle et quels véhicules sont concernés.

## En pratique

```json
{
  "id": "CVE-2021-44228",
  "nom": "Log4Shell",
  "produit": "Apache Log4j 2",
  "score_cvss": 10.0,
  "corrige_dans": "2.17.1"
}
```

## Pièges courants

- Croire qu'une dépendance sans CVE est sûre : une faille peut ne pas encore être publiée.
- Ignorer les alertes des outils parce qu'il y en a trop : on trie par gravité, mais on traite.

## À retenir

- Un identifiant public par faille connue.
- `npm audit` et Dependabot comparent tes dépendances aux CVE.
