---
mot: TREELESS
titre: Clone treeless
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Clone treeless
  url: https://git-scm.com/docs/partial-clone
defis:
- affirmation: Un clone treeless contient tous les commits de l'historique.
  reponse: vrai
  explication: Adapté aux builds jetables.
  phrase: Adapté aux builds jetables
- affirmation: Un clone treeless est le meilleur choix pour fouiller souvent l'historique.
  reponse: faux
  explication: Explorer l'historique déclenche de nombreux téléchargements.
  phrase: 'Le choisir pour développer au quotidien : explorer l''historique déclenche de nombreux téléchargements.'
---

## Définition

Un clone treeless **télécharge les commits sans les arbres ni les fichiers anciens**. Git les récupère à la demande, ce qui accélère le clone initial.

## Analogie

Un catalogue avec les titres seuls, les chapitres étant commandés quand on les ouvre.

## En pratique

```bash
# filtre tree:0 = aucun arbre d'avance
git clone --filter=tree:0 URL app
cd app
git log --oneline
```

## Pièges courants

- Le choisir pour développer au quotidien : explorer l'historique déclenche de nombreux téléchargements.
- Le confondre avec un clone superficiel : ici tous les commits sont bien présents.

## À retenir

- Adapté aux builds jetables
- L'historique des commits reste complet
