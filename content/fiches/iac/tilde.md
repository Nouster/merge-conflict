---
mot: TILDE
titre: Contrainte ~>
niveau: 2
voir_aussi: [REGISTRY, PROVIDER, LOCK]
docs:
  - titre: Documentation de Terraform – Contraintes de version
    url: https://developer.hashicorp.com/terraform/language/expressions/version-constraints
defis:
  - affirmation: "`~> 5.0` accepte la version 6.0."
    reponse: faux
    explication: "Seulement les 5.x."
    phrase: "Écrire `>= 5.0` : la version 6 arrive un jour et casse le projet."
  - affirmation: "`~> 5.2.0` n'accepte que les correctifs 5.2.x."
    reponse: vrai
    explication: "Plus le dernier chiffre est précis, plus c'est strict."
    phrase: "Le dernier chiffre écrit est celui qui peut monter."
---

## Définition

L'opérateur **~>** (le tilde) accepte les versions qui ne changent que le **dernier chiffre écrit** : `~> 5.0` accepte 5.1, 5.9, mais pas 6.0. Il laisse passer les correctifs en bloquant les changements majeurs.

## Analogie

« Même modèle, n'importe quelle couleur » : on accepte des variantes, pas un autre modèle.

## En pratique

```hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}
```

## Pièges courants

- Écrire `>= 5.0` : la version 6 arrive un jour et casse le projet.
- Oublier le fichier de verrou : chaque poste peut prendre une version différente.

## À retenir

- `~> 5.0` accepte les 5.x, pas la 6.
- Le dernier chiffre écrit est celui qui peut monter.
