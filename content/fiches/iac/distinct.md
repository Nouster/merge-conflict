---
mot: DISTINCT
titre: distinct
niveau: 2
voir_aussi: [SET]
docs:
  - titre: Documentation de Terraform – distinct
    url: https://developer.hashicorp.com/terraform/language/functions/distinct
defis:
  - affirmation: "distinct trie la liste avant de la renvoyer."
    reponse: faux
    explication: "Elle garde l'ordre des premières apparitions."
    phrase: "Croire qu'elle trie : l'ordre d'origine est conservé."
  - affirmation: "distinct garde la première occurrence de chaque élément."
    reponse: vrai
    explication: "Les répétitions suivantes sont retirées."
    phrase: "La première apparition est gardée."
---

## Définition

**`distinct`** **retire les doublons** d'une liste en gardant la première apparition de chaque élément. L'ordre d'origine est conservé.

## Analogie

Rayer d'une liste d'invités les noms écrits une seconde fois.

## En pratique

```hcl
locals {
  z = distinct(["b", "a", "b"])   # ["b", "a"]
}
```

## Pièges courants

- Croire qu'elle trie : l'ordre d'origine est conservé.
- La confondre avec `toset`, qui change le type et perd l'ordre.

## À retenir

- La première apparition est gardée.
- Le résultat reste une liste.
