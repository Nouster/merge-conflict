---
mot: OCI
titre: "Registres OCI"
niveau: 3
voir_aussi: [OPENTOFU, MODULE]
docs:
  - titre: "OpenTofu – Sources de modules"
    url: https://opentofu.org/docs/language/modules/sources/
defis:
  - affirmation: "Un registre OCI ne peut contenir que des images de conteneurs."
    reponse: faux
    explication: "Il peut distribuer d'autres artefacts, comme des modules."
    phrase: "Réserver le registre aux seules images."
  - affirmation: "OpenTofu sait télécharger un module depuis un registre OCI."
    reponse: vrai
    explication: "L'adresse commence par `oci://`."
    phrase: "Le registre d'images sert aussi aux modules."
---

## Définition

**OCI** (Open Container Initiative) définit des formats ouverts. Ses **registres** peuvent distribuer des **modules** OpenTofu.

## Analogie

Un entrepôt conçu pour des colis standard accepte tout ce qui est emballé ainsi.

## En pratique

```text
module "vpc" {
  source = "oci://ghcr.io/acme/vpc?tag=1.0.0"
}
```

## Pièges courants

- Réserver le registre aux seules images.
- Oublier que cette source est propre à OpenTofu.

## À retenir

- Le registre d'images sert aussi aux modules.
- Préfixe `oci://`.
