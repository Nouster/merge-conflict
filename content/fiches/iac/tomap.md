---
mot: TOMAP
titre: tomap
niveau: 2
voir_aussi: [ANY, TUPLE, KEYS]
docs:
  - titre: Documentation de Terraform – tomap
    url: https://developer.hashicorp.com/terraform/language/functions/tomap
defis:
  - affirmation: "`tomap` garde un type différent pour chaque valeur."
    reponse: faux
    explication: "Une map impose un type unique."
    phrase: "Croire qu'on garde des types différents : Terraform les convertit vers un type commun."
  - affirmation: "`tomap` produit des paires clé-valeur."
    reponse: vrai
    explication: "C'est la définition d'une map."
    phrase: "Une map a un seul type de valeur."
---

## Définition

**`tomap`** convertit une valeur en **map** : des paires clé-valeur dont **toutes les valeurs ont le même type**. Elle sert à lever une ambiguïté de type.

## Analogie

Un casier à étiquettes où tous les tiroirs doivent contenir la même sorte d'objet.

## En pratique

```hcl
locals {
  tags = tomap({
    env  = "prod"
    team = "web"   # même type partout
  })
}
```

## Pièges courants

- Croire qu'on garde des types différents : Terraform les convertit vers un type commun.
- L'utiliser partout : la conversion est souvent automatique.

## À retenir

- Une map a un seul type de valeur.
- Utile quand le type doit être explicite.
