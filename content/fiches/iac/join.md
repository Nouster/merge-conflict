---
mot: JOIN
titre: "Fonction join"
niveau: 1
voir_aussi: [SPLIT, TERRAFORM]
docs:
  - titre: "Documentation de Terraform – join"
    url: https://developer.hashicorp.com/terraform/language/functions/join
defis:
  - affirmation: "`join` découpe un texte en liste."
    reponse: faux
    explication: "C'est `split` ; `join` fait l'inverse."
    phrase: "Confondre `join`, qui assemble, avec `split`, qui découpe."
  - affirmation: "Le séparateur est le premier argument de `join`."
    reponse: vrai
    explication: "La forme est `join(separateur, liste)`."
    phrase: "`join(séparateur, liste)` renvoie un texte."
---

## Définition

**`join`** **colle les éléments d'une liste** en un seul texte, avec un séparateur entre chacun.

## Analogie

Enfiler des perles en glissant un nœud entre deux.

## En pratique

```hcl
locals {
  zones = join(", ", ["a", "b"])  # "a, b"
}
```

## Pièges courants

- Confondre `join`, qui assemble, avec `split`, qui découpe.
- Inverser les arguments : le séparateur vient en premier.

## À retenir

- `join(séparateur, liste)` renvoie un texte.
- `split` fait le chemin inverse.
