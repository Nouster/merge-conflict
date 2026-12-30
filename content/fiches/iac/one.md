---
mot: ONE
titre: Fonction one
niveau: 3
voir_aussi: [TERRAFORM, FOREACH]
docs:
  - titre: Documentation Terraform – one
    url: https://developer.hashicorp.com/terraform/language/functions/one
defis:
  - affirmation: "`one` renvoie le premier élément d'une liste de trois."
    reponse: faux
    explication: "Elle échoue dès qu'il y a plus d'un élément."
    phrase: "L'utiliser pour prendre le premier : avec deux éléments, c'est une erreur."
  - affirmation: "`one([])` renvoie `null`."
    reponse: vrai
    explication: "Une liste vide ne provoque pas d'erreur."
    phrase: "Liste vide : `null`."
---

## Définition

**`one`** prend une liste de **zéro ou un élément** : elle renvoie cet élément, ou `null`. Au-delà, elle échoue.

## Analogie

Ouvrir une boîte censée contenir une seule clé, ou rien.

## En pratique

```hcl
output "ip" {
  # 0 ou 1 instance selon count
  value = one(aws_instance.web[*].public_ip)
}
```

## Pièges courants

- L'utiliser pour prendre le premier : avec deux éléments, c'est une erreur.
- Écrire `[0]` sur une ressource à `count = 0` : l'indice n'existe pas.

## À retenir

- Liste vide : `null`.
- Deux ou plus : erreur.
