---
mot: CONWAY
titre: Loi de Conway
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Loi de Conway
  url: https://martinfowler.com/bliki/ConwaysLaw.html
defis:
- affirmation: La structure des équipes influence le découpage du logiciel.
  reponse: vrai
  explication: Le logiciel reflète l'organisation.
  phrase: Le logiciel reflète l'organisation.
- affirmation: L'architecture peut être dessinée sans tenir compte des équipes.
  reponse: faux
  explication: Organiser les deux ensemble.
  phrase: 'Dessiner l''architecture sans regarder les équipes : organiser les deux ensemble.'
---

## Définition

La loi de Conway dit que **l'architecture d'un système reproduit la communication de l'organisation qui le conçoit**. Des équipes qui se parlent peu produisent des modules qui s'intègrent mal.

## Analogie

Des cuisines séparées par service finissent par proposer des menus séparés.

## En pratique

```text
équipe Web    -> module web
équipe API    -> module API   # les frontières se reflètent
équipe Base   -> module données
```

## Pièges courants

- Dessiner l'architecture sans regarder les équipes : organiser les deux ensemble.
- Croire qu'un outil efface les silos : améliorer d'abord la communication entre équipes.

## À retenir

- Le logiciel reflète l'organisation.
- Réorganiser les équipes influence l'architecture.
