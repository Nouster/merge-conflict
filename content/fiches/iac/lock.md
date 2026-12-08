---
mot: LOCK
titre: Lock
niveau: 3
voir_aussi: [STATE, BACKEND, APPLY]
docs:
  - titre: Terraform – Verrouillage de l'état
    url: https://developer.hashicorp.com/terraform/language/state/locking
defis:
  - affirmation: "Le verrou empêche aussi les modifications faites à la main dans la console cloud."
    reponse: faux
    explication: "Il protège le fichier d'état, pas les ressources elles-mêmes."
    phrase: "Croire que le verrou protège le cloud : il protège le fichier d'état, pas les ressources modifiées à la main."
  - affirmation: "`force-unlock` ne se lance qu'en dernier recours."
    reponse: vrai
    explication: "Si l'autre `apply` tourne encore, on risque de corrompre l'état."
    phrase: "`force-unlock` en dernier recours."
---

## Définition

Le **verrou** (lock) est posé sur l'état pendant un `apply`, pour qu'**une seule personne à la fois** le modifie. L'erreur `Error acquiring the state lock` signifie qu'un autre `apply` est en cours, ou qu'un processus a planté en le gardant.

## Analogie

Le panneau « occupé » sur une porte de toilettes : une personne à la fois.

## En pratique

```bash
terraform apply
# Error: Error acquiring the state lock
terraform force-unlock 3f2a-91bc
```

## Pièges courants

- Lancer `force-unlock` dès l'erreur : si l'autre `apply` tourne encore, on risque de corrompre l'état.
- Croire que le verrou protège le cloud : il protège le fichier d'état, pas les ressources modifiées à la main.

## À retenir

- Verrou posé pendant un `apply`.
- Une erreur : quelqu'un d'autre travaille, ou un processus a planté.
- `force-unlock` en dernier recours.
