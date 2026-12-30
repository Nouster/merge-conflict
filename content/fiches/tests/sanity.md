---
mot: SANITY
titre: "Sanity test"
niveau: 2
voir_aussi: [SMOKE, BUILD, FIX]
docs:
  - titre: "ISTQB Glossary"
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Un sanity test se concentre sur la zone qui vient de changer."
    reponse: vrai
    explication: "Il sert de filtre rapide."
    phrase: "Sanity : étroit et rapide, après un changement."
  - affirmation: "Un sanity test réussi vaut validation complète du correctif."
    reponse: faux
    explication: "La campagne de régression reste nécessaire."
    phrase: "Le prendre pour une validation complète du correctif."
---

## Définition

Un **sanity test** est une **vérification rapide et ciblée** : après un changement ou un correctif, on s'assure que la zone touchée se comporte raisonnablement avant d'aller plus loin. Il est plus étroit qu'un smoke test, qui survole toute l'application.

## Analogie

Après le changement d'une roue, on fait un tour de parking avant de prendre l'autoroute.

## En pratique

```bash
# seulement les tests de la zone corrigée
npx jest panier
# puis, si tout va bien, la campagne complète
npx jest
```

## Pièges courants

- Le prendre pour une validation complète du correctif.
- Confondre sanity et smoke : l'un est ciblé, l'autre large.

## À retenir

- Sanity : étroit et rapide, après un changement.
- Smoke : large et peu profond.
