---
mot: "REGEXP"
titre: "Expression régulière"
niveau: 3
voir_aussi: [PERL, NAME]
docs:
  - titre: "Documentation Git – Expression régulière"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "`*.js` est une expression régulière."
    reponse: faux
    explication: "C'est un glob."
    phrase: "Oublier d'échapper le point."
  - affirmation: "`git grep -E` l'accepte."
    reponse: vrai
    explication: "Le point vaut n'importe quel caractère."
    phrase: "Le point vaut n'importe quel caractère."
---

## Définition

Une **regexp** est un **motif de recherche** textuel.

## Analogie

Un portrait-robot du texte cherché.

## En pratique

```bash
git config --get-regexp "^alias\\."
git log --regexp-ignore-case --grep=panier
```

## Pièges courants

- Oublier d'échapper le point.
- Confondre joker de fichier et regexp.

## À retenir

- Le point vaut n'importe quel caractère.
- `-i` ignore la casse.
