---
mot: "TIP"
titre: "Pointe de branche"
niveau: 3
voir_aussi: [ORPHAN, ONTO]
docs:
  - titre: "Documentation Git – Pointe de branche"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "La pointe d'une branche est son premier commit."
    reponse: faux
    explication: "C'est le dernier."
    phrase: "Confondre la pointe et la base d'une branche."
  - affirmation: "Un reset déplace la pointe."
    reponse: vrai
    explication: "Une branche désigne sa pointe."
    phrase: "Une branche désigne sa pointe."
---

## Définition

Le **tip** est le **dernier commit** d'une branche.

## Analogie

Le bout du rameau qui pousse.

## En pratique

```bash
git rev-parse main
git branch -v
```

## Pièges courants

- Confondre la pointe et la base d'une branche.
- Croire qu'une branche contient des fichiers.

## À retenir

- Une branche désigne sa pointe.
- Un commit la fait avancer.
