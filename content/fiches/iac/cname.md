---
mot: CNAME
titre: CNAME
niveau: 2
voir_aussi: [ALB, ALIAS]
docs:
  - titre: Documentation d'AWS – Types d'enregistrements DNS
    url: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
defis:
  - affirmation: "Un CNAME peut pointer directement vers une adresse IP."
    reponse: faux
    explication: "Il pointe vers un nom ; pour une IP, c'est A ou AAAA."
    phrase: "Mettre une IP dans un CNAME : il attend un nom."
  - affirmation: "Un CNAME est interdit à la racine d'un domaine."
    reponse: vrai
    explication: "La racine porte d'autres enregistrements, incompatibles avec lui."
    phrase: "Pas de CNAME à la racine."
---

## Définition

Un **CNAME** est un enregistrement DNS qui fait d'un nom **l'alias d'un autre nom**. L'adresse est ensuite cherchée sur ce second nom.

## Analogie

Une réexpédition de courrier : « voir à tel autre nom ».

## En pratique

```hcl
resource "aws_route53_record" "www" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "www"
  type    = "CNAME" # alias vers un autre nom
  ttl     = 300
  records = ["app.exemple.net"]
}
```

## Pièges courants

- Mettre une IP dans un CNAME : il attend un nom.
- En placer un à la racine du domaine : utiliser un `alias` Route 53.

## À retenir

- Pas de CNAME à la racine.
- D'un nom vers un nom.
