---
mot: TAG
titre: "Tag"
niveau: 1
voir_aussi: [EXIT, MANUAL, RELEASE]
docs:
  - titre: "Documentation Git – Tag"
    url: https://git-scm.com/docs/git-tag
defis:
  - affirmation: "Un tag d'image peut être déplacé vers une autre image."
    reponse: vrai
    explication: "Il sert à retrouver une version."
    phrase: "Nom d'une version."
  - affirmation: "Un tag d'image désigne pour toujours le même contenu."
    reponse: faux
    explication: "Un tag Git n'est pas poussé sans le demander."
    phrase: "Un tag d'image peut être déplacé : seul le digest désigne un contenu fixe."
---

## Définition

Un **tag** marque un commit ou une image d'un nom lisible. Il sert à retrouver une version.

## Analogie

Le marque-page avec un numéro.

## En pratique

```bash
git tag -a v1.2.0 -m "v1.2.0"
git push origin v1.2.0
```

## Pièges courants

- Un tag d'image peut être déplacé : seul le digest désigne un contenu fixe.
- Un tag Git n'est pas poussé sans le demander.

## À retenir

- Nom d'une version.
- À pousser explicitement.
