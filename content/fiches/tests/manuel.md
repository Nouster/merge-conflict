---
mot: MANUEL
titre: Test manuel
niveau: 1
voir_aussi: [AUTOMATISER, VALIDATION]
docs:
  - titre: ISTQB – Glossaire
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Un test manuel est toujours moins utile qu'un test automatique."
    reponse: faux
    explication: "Il trouve ce qu'aucun script n'a prévu."
    phrase: "Un test manuel trouve ce qu'aucun script n'a prévu."
  - affirmation: "Un test manuel répété à chaque version est un bon candidat à l'automatisation."
    reponse: vrai
    explication: "Il coûte du temps à chaque fois."
    phrase: "Un test manuel répété est un bon candidat à l'automatisation."
---

## Définition

Un test **manuel** est fait **à la main** : une personne clique dans l'application et regarde le résultat. Il est lent et répétitif, mais irremplaçable pour **explorer** et juger l'**ergonomie**.

## Analogie

Goûter la sauce : aucun thermomètre ne dit si elle est bonne.

## En pratique

```bash
# Un test manuel se décrit en étapes, pour pouvoir le refaire :
# 1. Ouvrir /panier  2. Ajouter un livre  3. Cliquer sur « Payer »
# Attendu : la page de paiement affiche le bon total.
```

## Pièges courants

- Refaire à la main, à chaque version, des vérifications répétitives qu'un script ferait mieux.
- Mépriser les tests manuels : l'exploration trouve des bugs imprévus.

## À retenir

- Un test manuel répété est un bon candidat à l'automatisation.
- Un test manuel trouve ce qu'aucun script n'a prévu.
