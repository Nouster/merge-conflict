---
mot: PETS
titre: Pets contre cattle
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Pets contre cattle
  url: https://learn.microsoft.com/en-us/devops/deliver/what-is-infrastructure-as-code
defis:
- affirmation: Un serveur traité en bétail peut être détruit puis recréé par le code.
  reponse: vrai
  explication: Un serveur doit pouvoir être remplacé.
  phrase: Un serveur doit pouvoir être remplacé
- affirmation: Réparer un serveur à la main par SSH est la bonne pratique en infrastructure as code.
  reponse: faux
  explication: La correction disparaît à la reconstruction, il faut changer le code.
  phrase: 'Réparer un serveur par SSH : la correction disparaît à la reconstruction, il faut changer le code.'
---

## Définition

Un pet est un **serveur unique qu'on soigne à la main**, un cattle un serveur remplaçable. L'IaC vise le second, pour reconstruire au lieu de réparer.

## Analogie

Un animal de compagnie qu'on emmène chez le vétérinaire, face à un troupeau numéroté.

## En pratique

```hcl
resource "aws_instance" "web" {
  count         = 3          # troupeau, pas d'animal unique
  ami           = var.ami
  instance_type = "t3.micro"
}
```

## Pièges courants

- Réparer un serveur par SSH : la correction disparaît à la reconstruction, il faut changer le code.
- Garder des données uniques sur la machine : elle ne peut plus être remplacée sans perte.

## À retenir

- Un serveur doit pouvoir être remplacé
- Les données vivent hors de la machine
