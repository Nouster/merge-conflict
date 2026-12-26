---
mot: "MODIFIE"
titre: "Fichier modifié"
niveau: 1
voir_aussi: ["STAGED", "UNTRACKED", "DELETED", "STATUS"]
docs:
  - titre: "Documentation Git – Fichier modifié"
    url: https://git-scm.com/docs/gittutorial
defis:
  - affirmation: "Un fichier modifié est automatiquement commité."
    reponse: faux
    explication: "Il faut d'abord le préparer."
    phrase: "Penser qu'un fichier modifié sera pris par le prochain commit sans `git add`."
  - affirmation: "`git status` le signale."
    reponse: vrai
    explication: "Modifié ne veut pas dire préparé."
    phrase: "Modifié ne veut pas dire préparé."
---

## Définition

Un fichier **modifié** est **suivi**, son contenu a changé depuis le dernier commit, et il **n'est pas encore préparé**.

## Analogie

Une copie annotée qu'on n'a pas encore mise dans l'enveloppe.

## En pratique

```bash
git status
git diff
git add notes.txt
```

## Pièges courants

- Penser qu'un fichier modifié sera pris par le prochain commit sans `git add`.
- Jeter ses changements avec `git restore` sans les relire.

## À retenir

- Modifié ne veut pas dire préparé.
- `git diff` montre les changements non préparés.
