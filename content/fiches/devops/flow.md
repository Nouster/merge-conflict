---
mot: FLOW
titre: FLOW
niveau: 1
voir_aussi: []
docs:
- titre: itrevolution.com
  url: https://itrevolution.com/articles/the-three-ways-principles-underpinning-devops/
defis:
- affirmation: Petits lots.
  reponse: vrai
  explication: Le flux désigne le travail qui avance sans attente, du code à la production.
  phrase: Petits lots.
- affirmation: 'Bonne idée : ouvrir beaucoup de chantiers à la fois.'
  reponse: faux
  explication: Limiter le travail en cours fait finir plus vite.
  phrase: 'Ouvrir beaucoup de chantiers à la fois : limiter le travail en cours fait finir plus vite.'
---

## Définition

Le **flux** désigne le travail qui avance sans attente, du code à la production. Le lean cherche à le rendre continu.

## Analogie

Une chaîne de montage : un poste bloqué arrête tout le monde.

## En pratique

```text
commit -> build -> test -> déploiement, sans file d'attente
```

## Pièges courants

- Ouvrir beaucoup de chantiers à la fois : limiter le travail en cours fait finir plus vite.
- Optimiser une seule étape : le goulot d'étranglement fixe la vitesse de l'ensemble.

## À retenir

- Petits lots.
- Peu de travail en cours.
