---
mot: COALESCE
titre: coalesce
niveau: 2
voir_aussi: [COMPACT, NULLABLE]
docs:
  - titre: Documentation de Terraform – coalesce
    url: https://developer.hashicorp.com/terraform/language/functions/coalesce
defis:
  - affirmation: "`coalesce` colle tous ses arguments ensemble."
    reponse: faux
    explication: "Elle n'en renvoie qu'un seul."
    phrase: "La confondre avec une concaténation : elle choisit une valeur."
  - affirmation: "`coalesce` ignore les textes vides et les `null`."
    reponse: vrai
    explication: "Elle renvoie le premier argument utilisable."
    phrase: "Le premier non vide."
---

## Définition

**`coalesce`** **renvoie le premier argument qui n'est ni `null` ni un texte vide**.

## Analogie

Essayer les clés une à une et garder la première qui existe.

## En pratique

```hcl
locals {
  nom = coalesce(var.nom, "web") # repli si var.nom est vide
}
```

## Pièges courants

- La confondre avec une concaténation : elle choisit une valeur.
- L'appeler avec des valeurs toutes vides : elle échoue.

## À retenir

- Le premier non vide.
- Pratique pour une valeur de repli.
