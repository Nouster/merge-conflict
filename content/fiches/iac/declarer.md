---
mot: DECLARER
titre: Déclarer l'état voulu
niveau: 1
voir_aussi: [DECLARATIF, IMPERATIF, TERRAFORM]
docs:
  - titre: Documentation de Terraform – Le langage
    url: https://developer.hashicorp.com/terraform/language
defis:
  - affirmation: "Déclarer, c'est écrire la liste des commandes à lancer dans l'ordre."
    reponse: faux
    explication: "C'est décrire le résultat."
    phrase: "Écrire des étapes déguisées (scripts appelés partout) : on perd l'avantage du déclaratif."
  - affirmation: "Si la ressource existe déjà comme décrite, Terraform ne fait rien."
    reponse: vrai
    explication: "Le résultat est atteint."
    phrase: "Si tout est déjà conforme, rien ne se passe."
---

## Définition

**Déclarer**, c'est décrire **le résultat voulu** (« un bucket nommé logs ») plutôt que les étapes. L'outil compare ce résultat à ce qui existe et calcule lui-même quoi créer, modifier ou supprimer.

## Analogie

Commander « une table pour quatre » au restaurant, sans expliquer comment poser les couverts.

## En pratique

```hcl
resource "aws_s3_bucket" "logs" {
  bucket = "logs-exemple"
}
```

## Pièges courants

- Écrire des étapes déguisées (scripts appelés partout) : on perd l'avantage du déclaratif.
- Croire que l'ordre des blocs dans le fichier compte : l'outil calcule les dépendances.

## À retenir

- On décrit le résultat, l'outil trouve le chemin.
- Si tout est déjà conforme, rien ne se passe.
