---
mot: SHA
titre: "SHA"
niveau: 3
voir_aussi: [MIN, FORMATLIST]
docs:
  - titre: "Terraform – Fonction sha256"
    url: https://developer.hashicorp.com/terraform/language/functions/sha256
defis:
  - affirmation: "On peut déchiffrer une empreinte SHA pour retrouver le texte."
    reponse: faux
    explication: "Le hachage est à sens unique."
    phrase: "Prendre un hachage pour un chiffrement : on ne revient pas en arrière."
  - affirmation: "La même entrée donne toujours la même empreinte SHA."
    reponse: vrai
    explication: "C'est ce qui permet de détecter un changement."
    phrase: "Même entrée, même empreinte."
---

## Définition

**SHA** est une famille de fonctions de **hachage** : elles transforment un texte en une **empreinte** de taille fixe. Terraform propose `sha1`, `sha256` et `sha512`.

## Analogie

Une empreinte digitale : elle identifie, mais on ne reconstruit pas la personne à partir d'elle.

## En pratique

```hcl
locals {
  empreinte = sha256("bonjour") # toujours la même
}
```

## Pièges courants

- Prendre un hachage pour un chiffrement : on ne revient pas en arrière.
- Utiliser SHA-1 pour la sécurité : il est considéré comme cassé.

## À retenir

- Même entrée, même empreinte.
- Sert à repérer qu'un contenu a changé.
