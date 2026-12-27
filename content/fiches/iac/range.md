---
mot: RANGE
titre: range
niveau: 2
voir_aussi: [FOREACH]
docs:
  - titre: Documentation de Terraform – range
    url: https://developer.hashicorp.com/terraform/language/functions/range
defis:
  - affirmation: "`range(3)` contient le nombre 3."
    reponse: faux
    explication: "La limite est exclue."
    phrase: "Croire que la borne de fin est incluse."
  - affirmation: "`range(3)` commence à 0."
    reponse: vrai
    explication: "C'est le début par défaut."
    phrase: "Fin exclue."
---

## Définition

**`range`** **génère une suite de nombres** à partir d'une limite, d'un début et d'un pas. La **fin est exclue**.

## Analogie

Les numéros de tickets distribués, en s'arrêtant juste avant le dernier annoncé.

## En pratique

```hcl
locals {
  a = range(3)          # [0, 1, 2]
  b = range(1, 7, 2)    # [1, 3, 5]
}
```

## Pièges courants

- Croire que la borne de fin est incluse.
- Oublier qu'avec un seul argument la suite part de 0.

## À retenir

- Fin exclue.
- Départ à 0 par défaut.
