---
mot: BLAME
titre: "git blame"
niveau: 1
voir_aussi: [CULTURE, ONCALL, SHARING]
docs:
  - titre: "Documentation Git – git blame"
    url: https://git-scm.com/docs/git-blame
defis:
  - affirmation: "`git blame` montre qui a modifié chaque ligne en dernier."
    reponse: vrai
    explication: "Il sert à retrouver le contexte d'un changement."
    phrase: "Auteur de chaque ligne."
  - affirmation: "`git blame` sert surtout à trouver un coupable."
    reponse: faux
    explication: "Un reformatage massif masque l'auteur réel."
    phrase: "Le but n'est pas de désigner un coupable : c'est de comprendre pourquoi."
---

## Définition

**git blame** indique, ligne par ligne, le dernier commit et son auteur. Il sert à retrouver le contexte d'un changement.

## Analogie

Les initiales en marge d'un document partagé.

## En pratique

```bash
git blame -L 10,20 app.js   # lignes 10 à 20
```

## Pièges courants

- Le but n'est pas de désigner un coupable : c'est de comprendre pourquoi.
- Un reformatage massif masque l'auteur réel.

## À retenir

- Auteur de chaque ligne.
- Il mène au commit et à sa raison.
