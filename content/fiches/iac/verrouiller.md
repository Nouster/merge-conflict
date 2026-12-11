---
mot: VERROUILLER
titre: Verrouiller l'état
niveau: 2
voir_aussi: [LOCK, BACKEND, STATE]
docs:
  - titre: Documentation de Terraform – Verrouillage de l'état
    url: https://developer.hashicorp.com/terraform/language/state/locking
defis:
  - affirmation: "Deux apply simultanés sur le même état fusionnent leurs changements."
    reponse: faux
    explication: "Ils peuvent le corrompre."
    phrase: "Lancer `force-unlock` alors qu'une autre exécution tourne encore."
  - affirmation: "Avec un backend qui verrouille, le second apply attend ou échoue."
    reponse: vrai
    explication: "Il ne touche pas à l'état."
    phrase: "Le second apply attend ou échoue, sans rien casser."
---

## Définition

**Verrouiller** l'état empêche deux personnes ou deux pipelines de le **modifier en même temps**. Le backend pose un verrou au début de `plan` ou `apply` et le retire à la fin. Sans verrou, deux écritures simultanées peuvent corrompre l'état.

## Analogie

Le panneau « occupé » sur la porte d'une cabine d'essayage.

## En pratique

```hcl
terraform {
  backend "s3" {
    bucket       = "etat-exemple"
    key          = "prod/terraform.tfstate"
    region       = "eu-west-3"
    use_lockfile = true
  }
}
```

## Pièges courants

- Lancer `force-unlock` alors qu'une autre exécution tourne encore.
- Garder l'état sur un poste : aucun verrou ne protège l'équipe.

## À retenir

- Le verrou empêche deux écritures simultanées de l'état.
- Le second apply attend ou échoue, sans rien casser.
