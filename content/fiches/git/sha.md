---
mot: "SHA"
titre: "Empreinte SHA"
niveau: 1
voir_aussi: ["HASH", "COMMIT"]
docs:
  - titre: "Documentation Git – Empreinte SHA"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Deux commits successifs ont des SHA consécutifs."
    reponse: faux
    explication: "Ils n'ont aucun ordre."
    phrase: "Recopier un SHA à la main avec une faute."
  - affirmation: "Changer un caractère change tout le SHA."
    reponse: vrai
    explication: "Un SHA identifie un commit."
    phrase: "Un SHA identifie un commit."
---

## Définition

Le **SHA** est **l'empreinte** qui identifie un commit, calculée à partir de son contenu.

## Analogie

L'empreinte digitale d'un document.

## En pratique

```bash
git rev-parse HEAD
git log --oneline -3
```

## Pièges courants

- Recopier un SHA à la main avec une faute.
- Croire qu'un SHA est un numéro qui s'incrémente.

## À retenir

- Un SHA identifie un commit.
- Quelques caractères suffisent souvent.
