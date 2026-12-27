---
mot: HOTFIX
titre: "Hotfix"
niveau: 2
voir_aussi: [FIX, DEFECT, BUILD]
docs:
  - titre: "Atlassian – Gitflow workflow"
    url: https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow
defis:
  - affirmation: "Un hotfix part de la version qui tourne en production."
    reponse: vrai
    explication: "On évite d'embarquer des changements non livrés."
    phrase: "Partir de la version en production."
  - affirmation: "L'urgence d'un hotfix justifie de sauter les tests."
    reponse: faux
    explication: "Un correctif non testé peut aggraver la panne."
    phrase: "Sauter les tests parce que c'est urgent."
---

## Définition

Un **hotfix** est un **correctif urgent appliqué à la version en production**, sans attendre la prochaine livraison prévue. Il reste petit et s'accompagne d'un test qui reproduit le bug.

## Analogie

Une rustine sur une chambre à air : on répare tout de suite, sans refaire le vélo.

## En pratique

```bash
git switch -c hotfix/total-negatif main   # partir de la production
npx jest panier                            # test qui reproduit, puis correctif
git switch main && git merge hotfix/total-negatif
git switch develop && git merge hotfix/total-negatif   # ne pas oublier
```

## Pièges courants

- Sauter les tests parce que c'est urgent.
- Oublier de reporter le correctif sur la branche de développement.

## À retenir

- Partir de la version en production.
- Ajouter un test de non-régression et reporter le correctif.
