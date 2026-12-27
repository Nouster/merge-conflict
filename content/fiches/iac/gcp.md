---
mot: GCP
titre: "Google Cloud Platform"
niveau: 2
voir_aussi: [CLOUD, PROVIDER]
docs:
  - titre: "Documentation de Google Cloud"
    url: https://cloud.google.com/docs/overview
defis:
  - affirmation: "Le provider Terraform de ce cloud s'appelle `gcp`."
    reponse: faux
    explication: "Il s'appelle `google`."
    phrase: "Chercher un provider nommé `gcp` dans Terraform."
  - affirmation: "Les ressources y sont rangées dans des projets."
    reponse: vrai
    explication: "Le projet isole droits et facture."
    phrase: "Ressources organisées en projets."
---

## Définition

**GCP** est le **cloud de Google** : machines, stockage, réseaux et services gérés, loués à la demande.

## Analogie

Louer des ateliers équipés plutôt que construire le sien.

## En pratique

```hcl
provider "google" {       # GCP avec Terraform
  project = "mon-projet"
  region  = "europe-west9"
}
```

## Pièges courants

- Chercher un provider nommé `gcp` dans Terraform.
- Oublier d'activer l'API d'un service avant de l'utiliser.

## À retenir

- Cloud de Google.
- Ressources organisées en projets.
