---
mot: ANYCAST
titre: Anycast
niveau: 3
voir_aussi: [IPSEC, ENI]
docs:
  - titre: "AWS CloudFront – Anycast"
    url: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/request-static-ips.html
defis:
  - affirmation: "En anycast, chaque site possède une adresse IP différente."
    reponse: faux
    explication: "Plusieurs sites annoncent la même adresse."
    phrase: "Anycast : une adresse, plusieurs lieux."
  - affirmation: "Le routage envoie le client vers le site le plus proche au sens du réseau."
    reponse: vrai
    explication: "La proximité suit les routes, pas les kilomètres."
    phrase: "Le plus proche pour le réseau répond."
---

## Définition

**Anycast** : une **même adresse IP annoncée depuis plusieurs lieux**. Le réseau dirige chaque client vers le plus proche.

## Analogie

Un numéro d'urgence unique : l'appel aboutit au centre le plus proche.

## En pratique

```bash
# même IP, site différent selon le point de départ
dig @1.1.1.1 example.com +short
traceroute 1.1.1.1
```

## Pièges courants

- Croire que « proche » veut dire en kilomètres.
- Le confondre avec un DNS qui renvoie des IP différentes.

## À retenir

- Anycast : une adresse, plusieurs lieux.
- Le plus proche pour le réseau répond.
