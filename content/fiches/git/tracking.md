---
mot: TRACKING
titre: Branche de suivi
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Branche de suivi
  url: https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches
defis:
- affirmation: git push -u enregistre la branche distante suivie par la branche locale.
  reponse: vrai
  explication: git push -u établit le suivi.
  phrase: git push -u établit le suivi
- affirmation: La référence origin/main se met à jour toute seule dès qu'un collègue pousse.
  reponse: faux
  explication: Elle ne bouge qu'avec un fetch, un pull ou un push.
  phrase: 'Croire que origin/main se met à jour seule : elle ne bouge qu''avec un fetch, un pull ou un push.'
---

## Définition

Le tracking est le **lien entre une branche locale et une branche distante**. Il permet à Git de savoir d'où tirer, où comparer et combien de commits séparent les deux.

## Analogie

Un colis suivi, dont on voit à tout moment l'écart entre l'envoi et l'arrivée.

## En pratique

```bash
git switch -c panier
# -u crée le lien de suivi
git push -u origin panier
git status -sb
git branch -vv
```

## Pièges courants

- Croire que origin/main se met à jour seule : elle ne bouge qu'avec un fetch, un pull ou un push.
- Pousser une nouvelle branche sans -u : avec les réglages par défaut, le lien de suivi n'est pas créé.

## À retenir

- git push -u établit le suivi
- origin/main date du dernier échange
