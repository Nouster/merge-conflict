---
mot: TTL
titre: TTL
niveau: 2
voir_aussi: [EIP, CLOUD]
docs:
  - titre: AWS Route 53 – Valeurs des enregistrements
    url: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-values-basic.html
defis:
  - affirmation: "Un changement DNS est toujours visible immédiatement."
    reponse: faux
    explication: "Les caches attendent la fin du TTL."
    phrase: "Croire qu'un changement DNS est immédiat : les caches gardent l'ancienne valeur."
  - affirmation: "Un TTL court accélère la prise en compte d'un changement."
    reponse: vrai
    explication: "Les caches expirent plus vite."
    phrase: "Durée de cache en secondes."
---

## Définition

Le **TTL** (*Time To Live*) d'un enregistrement DNS est la **durée pendant laquelle la réponse peut rester en cache**, en secondes.

## Analogie

La date limite sur un yaourt : après elle, on va en chercher un frais.

## En pratique

```hcl
resource "aws_route53_record" "web" {
  zone_id = var.zone_id
  name    = "www"
  type    = "A"
  ttl     = 300   # cinq minutes en cache
  records = [aws_eip.web.public_ip]
}
```

## Pièges courants

- Croire qu'un changement DNS est immédiat : les caches gardent l'ancienne valeur.
- Laisser un TTL long juste avant une migration.

## À retenir

- Durée de cache en secondes.
- Le baisser avant de migrer.
