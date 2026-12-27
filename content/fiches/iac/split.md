---
mot: SPLIT
titre: "Fonction split"
niveau: 1
voir_aussi: [JOIN, TERRAFORM]
docs:
  - titre: "Documentation de Terraform – split"
    url: https://developer.hashicorp.com/terraform/language/functions/split
defis:
  - affirmation: "`split` sur un texte vide renvoie une liste vide."
    reponse: faux
    explication: "Il renvoie une liste avec une chaîne vide."
    phrase: "Attendre une liste vide d'un texte vide : `split` renvoie `[\"\"]`."
  - affirmation: "`split(\",\", \"a,b\")` renvoie une liste de deux éléments."
    reponse: vrai
    explication: "Le texte est coupé à chaque virgule."
    phrase: "`split(séparateur, texte)` renvoie une liste."
---

## Définition

**`split`** **découpe un texte en liste** à chaque séparateur. C'est l'inverse de `join`.

## Analogie

Couper un ruban à chaque repère.

## En pratique

```hcl
locals {
  zones = split(",", "a,b")  # ["a", "b"]
}
```

## Pièges courants

- Attendre une liste vide d'un texte vide : `split` renvoie `[""]`.
- Inverser les arguments : le séparateur vient en premier.

## À retenir

- `split(séparateur, texte)` renvoie une liste.
- `join` fait le chemin inverse.
