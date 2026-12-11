---
mot: FEEDBACK
titre: Boucle de feedback
niveau: 1
voir_aussi: [INTEGRATION, MESURE, CULTURE]
docs:
  - titre: IT Revolution – The Three Ways
    url: https://itrevolution.com/articles/the-three-ways-principles-underpinning-devops/
defis:
  - affirmation: "Un feedback lent est aussi utile qu'un feedback rapide."
    reponse: faux
    explication: "Plus il arrive tard, plus l'erreur coûte cher."
    phrase: "Plus il arrive tard, plus l'erreur coûte cher."
  - affirmation: "La CI donne un feedback en quelques minutes après un push."
    reponse: vrai
    explication: "On corrige pendant qu'on a encore le code en tête."
    phrase: "La CI donne un feedback en quelques minutes après un push."
---

## Définition

Le **feedback** est le **retour** sur ce qu'on vient de faire : un test rouge, une alerte, un avis client. DevOps cherche à **raccourcir la boucle** : plus le retour est rapide, moins l'erreur coûte.

## Analogie

Toucher une plaque chaude : on retire la main tout de suite, pas une semaine plus tard.

## En pratique

```bash
git push && echo "Résultat de la CI dans ~5 min"
```

## Pièges courants

- Une CI qui prend une heure : on a déjà changé de sujet.
- Ignorer ce que disent les métriques de prod.

## À retenir

- Plus il arrive tard, plus l'erreur coûte cher.
- La CI donne un feedback en quelques minutes après un push.
