---
mot: SUBSTR
titre: substr
niveau: 2
voir_aussi: [INDEX]
docs:
  - titre: Documentation de Terraform – substr
    url: https://developer.hashicorp.com/terraform/language/functions/substr
defis:
  - affirmation: "Le troisième argument de substr est la position de fin."
    reponse: faux
    explication: "C'est la longueur du morceau à extraire."
    phrase: "Prendre le troisième argument pour une position de fin : c'est une longueur."
  - affirmation: "substr compte les positions à partir de 0."
    reponse: vrai
    explication: "Le premier caractère est en position 0."
    phrase: "La position de départ se compte à partir de 0."
---

## Définition

**`substr`** **extrait un morceau de texte** à partir d'une position et d'une longueur. Elle sert à raccourcir un nom quand un fournisseur en limite la taille.

## Analogie

Découper dans un ruban un bout de longueur donnée, à partir d'un repère.

## En pratique

```hcl
locals {
  court = substr("terraform", 0, 5)   # "terra"
  fin   = substr("terraform", -4, -1) # "form"
}
```

## Pièges courants

- Prendre le troisième argument pour une position de fin : c'est une longueur.
- Oublier que `-1` en longueur signifie jusqu'au bout.

## À retenir

- La position de départ se compte à partir de 0.
- Arguments : texte, départ, longueur.
