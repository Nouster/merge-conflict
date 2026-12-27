---
mot: DDOS
titre: "Attaque DDoS"
niveau: 3
voir_aussi: [IAM, MULTIAZ]
docs:
  - titre: "AWS – Protection contre les DDoS"
    url: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html
defis:
  - affirmation: "Une attaque DDoS vient d'une seule machine."
    reponse: faux
    explication: "Elle est distribuée : de nombreuses sources frappent en même temps."
    phrase: "Penser qu'il suffit de bloquer une adresse IP."
  - affirmation: "AWS Shield sert à protéger contre les attaques DDoS."
    reponse: vrai
    explication: "Sa version standard est incluse pour les clients AWS."
    phrase: "La protection se prévoit avant l'attaque."
---

## Définition

Une attaque **DDoS** **sature un service** avec du trafic venu de nombreuses machines, pour le rendre indisponible.

## Analogie

Des centaines de faux clients qui bouchent l'entrée d'un magasin.

## En pratique

```hcl
# règle WAF : limiter le débit par adresse IP
statement {
  rate_based_statement {
    limit              = 1000
    aggregate_key_type = "IP"
  }
}
```

## Pièges courants

- Penser qu'il suffit de bloquer une adresse IP.
- Ne compter que sur l'ajout de serveurs : la facture grimpe avec le trafic.

## À retenir

- La protection se prévoit avant l'attaque.
- Shield et WAF aident à la contrer.
