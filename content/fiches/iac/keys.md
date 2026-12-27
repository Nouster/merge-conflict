---
mot: KEYS
titre: keys
niveau: 2
voir_aussi: [TOMAP, FOREACH]
docs:
  - titre: Documentation de Terraform – keys
    url: https://developer.hashicorp.com/terraform/language/functions/keys
defis:
  - affirmation: "`keys` garde l'ordre d'écriture de la map."
    reponse: faux
    explication: "Elle trie les clés."
    phrase: "Croire que l'ordre d'écriture est conservé : les clés sont triées."
  - affirmation: "`keys` renvoie les noms d'une map."
    reponse: vrai
    explication: "Sans les valeurs."
    phrase: "Les clés, triées."
---

## Définition

**`keys`** renvoie la **liste des clés** d'une map, **triées par ordre alphabétique**. Sa voisine `values` renvoie les valeurs.

## Analogie

La liste des noms sur les boîtes aux lettres, sans le courrier.

## En pratique

```hcl
locals {
  ports = { web = 80, db = 5432 }
  noms  = keys(local.ports)   # ["db", "web"]
}
```

## Pièges courants

- Croire que l'ordre d'écriture est conservé : les clés sont triées.
- La confondre avec `values`, qui renvoie les valeurs.

## À retenir

- Les clés, triées.
- `values` pour les valeurs.
