---
mot: "ATOMIC"
titre: "Push atomique"
niveau: 3
voir_aussi: [FETCHSPEC, ONTO]
docs:
  - titre: "Documentation Git – Push atomique"
    url: https://git-scm.com/docs/git-push
defis:
  - affirmation: "`--atomic` pousse ce qui peut passer et ignore le reste."
    reponse: faux
    explication: "Un refus annule tout."
    phrase: "Pousser branche puis tag et laisser l'un échouer."
  - affirmation: "Utile pour une release."
    reponse: vrai
    explication: "Tout ou rien."
    phrase: "Tout ou rien."
---

## Définition

**`--atomic`** applique **toutes les mises à jour de références, ou aucune**.

## Analogie

Un virement groupé qui passe en entier ou pas du tout.

## En pratique

```bash
git push --atomic origin main v1.0
```

## Pièges courants

- Pousser branche puis tag et laisser l'un échouer.
- Compter dessus si le serveur ne le gère pas.

## À retenir

- Tout ou rien.
- Le serveur doit le prendre en charge.
