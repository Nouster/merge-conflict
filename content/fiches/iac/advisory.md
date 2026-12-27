---
mot: ADVISORY
titre: "Niveau advisory"
niveau: 3
voir_aussi: [SENTINEL, POLICY]
docs:
  - titre: "Sentinel – Niveaux d'application"
    url: https://developer.hashicorp.com/sentinel/docs/concepts/enforcement-levels
defis:
  - affirmation: "Une règle advisory violée empêche l'apply."
    reponse: faux
    explication: "Elle produit seulement un avertissement."
    phrase: "Croire qu'une règle advisory protège : elle avertit sans bloquer."
  - affirmation: "Sentinel propose aussi les niveaux soft-mandatory et hard-mandatory."
    reponse: vrai
    explication: "Le premier peut être contourné par une personne autorisée, le second non."
    phrase: "Trois niveaux : advisory, soft-mandatory, hard-mandatory."
---

## Définition

**Advisory** est le niveau d'application d'une règle qui **avertit sans bloquer**. Il permet d'observer son effet avant de la durcir.

## Analogie

Un radar pédagogique : il affiche ta vitesse, mais n'envoie pas d'amende.

## En pratique

```hcl
policy "tags-obligatoires" {
  source            = "./tags.sentinel"
  enforcement_level = "advisory" # avertit seulement
}
```

## Pièges courants

- Croire qu'une règle advisory protège : elle avertit sans bloquer.
- Ignorer les avertissements parce que le déploiement passe.

## À retenir

- Trois niveaux : advisory, soft-mandatory, hard-mandatory.
- Utile pour roder une règle.
