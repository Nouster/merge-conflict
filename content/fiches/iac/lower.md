---
mot: LOWER
titre: "La fonction lower"
niveau: 1
voir_aussi: [CONSOLE, HCL]
docs:
  - titre: "Terraform – Fonction lower"
    url: https://developer.hashicorp.com/terraform/language/functions/lower
defis:
  - affirmation: "`lower` modifie la variable qu'on lui donne."
    reponse: faux
    explication: "Elle renvoie un nouveau texte ; la variable ne change pas."
    phrase: "Croire que la variable est modifiée : la fonction renvoie un nouveau texte."
  - affirmation: "`lower(\"Prod\")` renvoie `\"prod\"`."
    reponse: vrai
    explication: "Toutes les lettres passent en minuscules."
    phrase: "Elle met un texte en minuscules."
---

## Définition

**lower** est une fonction de Terraform qui renvoie un texte **en minuscules**. Elle sert à normaliser des noms saisis librement.

## Analogie

Recopier une affiche en petites lettres : l'original reste au mur.

## En pratique

```hcl
locals {
  name = lower("App-Logs") # "app-logs"
}
```

## Pièges courants

- Croire que la variable est modifiée : la fonction renvoie un nouveau texte.
- Croire qu'elle retire les espaces ou les caractères interdits.

## À retenir

- Elle met un texte en minuscules.
- L'inverse s'appelle `upper`.
