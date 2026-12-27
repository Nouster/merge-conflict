---
mot: CVE
titre: "CVE"
niveau: 2
voir_aussi: [SYNC, LEADTIME, SONARQUBE]
docs:
  - titre: "www.cve.org – CVE"
    url: https://www.cve.org/About/Overview
defis:
  - affirmation: "Un CVE identifie une faille publique."
    reponse: vrai
    explication: "Il permet à tous de parler de la même."
    phrase: "Identifiant de faille."
  - affirmation: "Tout CVE est exploitable dans toute application."
    reponse: faux
    explication: "Ignorer les alertes anciennes finit par coûter cher."
    phrase: "Un CVE n'est pas forcément exploitable chez vous."
---

## Définition

Un **CVE** est l'identifiant public d'une faille connue. Il permet à tous de parler de la même.

## Analogie

Le numéro d'un rappel produit.

## En pratique

```text
CVE-2021-44228 : Log4j, exécution de code à distance
```

## Pièges courants

- Un CVE n'est pas forcément exploitable chez vous.
- Ignorer les alertes anciennes finit par coûter cher.

## À retenir

- Identifiant de faille.
- À évaluer puis corriger.
