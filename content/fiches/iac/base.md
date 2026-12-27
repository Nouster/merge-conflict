---
mot: BASE
titre: "base64encode"
niveau: 3
voir_aussi: [ENCODE, USERDATA]
docs:
  - titre: "Terraform – Fonction base64encode"
    url: https://developer.hashicorp.com/terraform/language/functions/base64encode
defis:
  - affirmation: "Le base64 protège un mot de passe."
    reponse: faux
    explication: "C'est un encodage réversible par n'importe qui, pas un chiffrement."
    phrase: "Prendre le base64 pour du chiffrement."
  - affirmation: "`base64decode` retrouve le texte encodé par `base64encode`."
    reponse: vrai
    explication: "Les deux fonctions sont inverses pour du texte UTF-8."
    phrase: "L'encodage est réversible."
---

## Définition

**`base64encode`** transforme un texte en **caractères ASCII sûrs**. Certaines API exigent ce format pour transporter un contenu.

## Analogie

Réécrire un message en alphabet morse : il change de forme, mais reste lisible par tous.

## En pratique

```hcl
locals {
  code  = base64encode("bonjour")  # "Ym9uam91cg=="
  clair = base64decode(local.code) # "bonjour"
}
```

## Pièges courants

- Prendre le base64 pour du chiffrement.
- Encoder deux fois : certains arguments attendent le texte brut et encodent eux-mêmes.

## À retenir

- L'encodage est réversible.
- Encoder n'est pas chiffrer.
