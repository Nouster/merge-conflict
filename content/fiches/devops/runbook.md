---
mot: RUNBOOK
titre: Runbook
niveau: 3
voir_aussi: [ALERTE, ASTREINTE, TOIL]
docs:
  - titre: Google SRE Book – Being On-Call
    url: https://sre.google/sre-book/being-on-call/
defis:
  - affirmation: "Un runbook n'a pas besoin d'être mis à jour."
    reponse: faux
    explication: "Un runbook périmé égare."
    phrase: "Un runbook périmé, qui donne de mauvaises commandes."
  - affirmation: "Chaque alerte devrait pointer vers son runbook."
    reponse: vrai
    explication: "On sait quoi faire à 3 h du matin."
    phrase: "Chaque alerte devrait pointer vers son runbook."
---

## Définition

Un **runbook** est une **fiche pas à pas** pour réagir à une alerte précise : quoi vérifier, quelles commandes lancer, qui prévenir. Il aide la personne d'astreinte, même si elle ne connaît pas le service.

## Analogie

La fiche de secours collée près de l'extincteur.

## En pratique

```bash
# runbook/file-commandes.md, étape 2
kubectl -n boutique get pods -l app=traitement-commandes
kubectl -n boutique rollout restart deploy/traitement-commandes
```

## Pièges courants

- Un runbook périmé, qui donne de mauvaises commandes.
- Un runbook si long qu'on ne le lit pas pendant la panne.

## À retenir

- Chaque alerte devrait pointer vers son runbook.
- Une étape répétée trop souvent se transforme en script.
