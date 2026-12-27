---
mot: EPHEMERAL
titre: Bloc ephemeral
niveau: 2
voir_aussi: [SENSITIVE, STATE, VAULT]
docs:
  - titre: "Documentation Terraform – Bloc ephemeral"
    url: https://developer.hashicorp.com/terraform/language/block/ephemeral
defis:
  - affirmation: "Une valeur `ephemeral` est enregistrée chiffrée dans l'état."
    reponse: faux
    explication: "Elle n'est écrite ni dans l'état ni dans le plan."
    phrase: "La confondre avec `sensitive`, qui masque l'affichage mais garde la valeur dans l'état."
  - affirmation: "Les valeurs d'un bloc `ephemeral` ne sont pas conservées dans l'état."
    reponse: vrai
    explication: "Elles ne vivent que le temps de l'opération."
    phrase: "`ephemeral` : rien dans l'état ni dans le plan."
---

## Définition

Un bloc **`ephemeral`** produit une ressource temporaire dont les **valeurs ne sont jamais écrites dans l'état**. Il convient aux secrets (Terraform 1.10 ou plus).

## Analogie

Un code à usage unique qu'on lit puis qu'on jette sans le noter.

## En pratique

```hcl
ephemeral "random_password" "db" {   # jamais dans l'état
  length = 20
}
```

## Pièges courants

- La confondre avec `sensitive`, qui masque l'affichage mais garde la valeur dans l'état.
- L'employer partout : sa valeur ne peut aller que dans des contextes prévus pour l'éphémère.

## À retenir

- `ephemeral` : rien dans l'état ni dans le plan.
- Idéal pour les secrets.
