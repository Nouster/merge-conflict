---
mot: GAMEDAY
titre: Game day
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Game day
  url: https://sre.google/sre-book/accelerating-sre-on-call/
defis:
- affirmation: Un game day sert à répéter la réaction à une panne.
  reponse: vrai
  explication: Répéter l'incident à froid.
  phrase: Répéter l'incident à froid
- affirmation: Un game day s'improvise sans prévenir ni fixer de limite.
  reponse: faux
  explication: On fixe d'abord un périmètre et une condition d'arrêt.
  phrase: 'Improviser la panne : on fixe d''abord un périmètre et une condition d''arrêt.'
---

## Définition

Un game day est un **exercice planifié de panne**, mené en équipe. Il sert à vérifier les alertes et les procédures avant qu'un vrai incident ne les éprouve.

## Analogie

L'exercice d'évacuation d'un immeuble, fait un jour calme.

## En pratique

```text
Scénario : la base principale tombe
Hypothèse : bascule en moins de 5 min   <- à vérifier
Qui observe, qui peut tout arrêter
Alertes reçues, temps mesurés
Actions correctives après l'exercice
```

## Pièges courants

- Improviser la panne : on fixe d'abord un périmètre et une condition d'arrêt.
- Ne rien noter : chaque écart observé doit devenir une action suivie.

## À retenir

- Répéter l'incident à froid
- Fixer les limites avant de commencer
