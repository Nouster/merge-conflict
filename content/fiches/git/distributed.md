---
mot: "DISTRIBUTED"
titre: "Distribué"
niveau: 2
voir_aussi: ["ORIGIN", "MIRROR"]
docs:
  - titre: "Documentation – Distribué"
    url: https://git-scm.com/about/distributed
defis:
  - affirmation: "Sans serveur, on ne peut pas valider avec Git."
    reponse: faux
    explication: "Le commit est local."
    phrase: "Croire que le travail est sauvé avant le push."
  - affirmation: "On valide et consulte l'historique hors ligne."
    reponse: vrai
    explication: "Chaque clone est complet."
    phrase: "Chaque clone est complet."
---

## Définition

Un système **distribué** donne à chaque clone **tout l'historique**, sans dépendre d'un serveur central.

## Analogie

Chaque lecteur possède la bibliothèque entière.

## En pratique

```bash
git log --oneline
```

## Pièges courants

- Croire que le travail est sauvé avant le push.
- Oublier de remercier pour un retour.

## À retenir

- Chaque clone est complet.
- On valide et consulte l'historique hors ligne.
