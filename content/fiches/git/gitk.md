---
mot: GITK
titre: gitk
niveau: 1
voir_aussi: []
docs:
- titre: Documentation gitk
  url: https://git-scm.com/docs/gitk
defis:
- affirmation: gitk affiche le graphe de l'historique dans une interface graphique.
  reponse: vrai
  explication: gitk dessine l'historique dans une fenêtre.
  phrase: gitk dessine l'historique dans une fenêtre
- affirmation: gitk est installé d'office avec Git sur toutes les distributions Linux.
  reponse: faux
  explication: Sous Linux il faut souvent installer un paquet séparé.
  phrase: 'Croire que gitk est toujours présent : sous Linux il faut souvent installer un paquet séparé.'
---

## Définition

gitk est un **visualiseur graphique de l'historique** livré avec Git. Il montre le graphe des branches et le détail de chaque commit dans une fenêtre.

## Analogie

Le plan du métro affiché au mur, plus lisible que la liste des stations.

## En pratique

```bash
# graphe de toutes les branches
gitk --all
# seulement l'historique d'un fichier
gitk -- src/app.js
# les commits récents
gitk --since="2 weeks ago"
```

## Pièges courants

- Croire que gitk est toujours présent : sous Linux il faut souvent installer un paquet séparé.
- Oublier l'option --all : seule la branche courante est alors affichée.

## À retenir

- gitk dessine l'historique dans une fenêtre
- Il accepte les filtres de git log
