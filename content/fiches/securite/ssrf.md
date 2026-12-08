---
mot: SSRF
titre: SSRF
niveau: 2
voir_aussi: [IDOR, ALLOWLIST, TRAVERSAL]
docs:
  - titre: OWASP – Server-Side Request Forgery Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Une SSRF n'est grave que si le serveur est exposé sur Internet."
    reponse: faux
    explication: "Elle sert justement à atteindre ce qui ne l'est pas : le réseau interne."
    phrase: "Croire que la faille est sans danger si le serveur n'expose rien : elle sert à atteindre le réseau interne."
  - affirmation: "Une liste des domaines autorisés protège mieux de la SSRF qu'une liste d'adresses interdites."
    reponse: vrai
    explication: "Il y a trop de façons d'écrire une adresse interne."
    phrase: "Parade : une liste des destinations autorisées."
---

## Définition

Une **SSRF** (Server-Side Request Forgery) pousse le **serveur** à appeler une **adresse choisie par l'attaquant**, souvent interne : base de données, console d'administration, service de métadonnées du cloud. Le serveur sert de relais vers ce que l'attaquant ne peut pas joindre lui-même.

## Analogie

Demander au réceptionniste d'un immeuble d'aller « chercher un colis » dans un bureau où toi, tu n'as pas le droit d'entrer.

## En pratique

```http
POST /apercu HTTP/1.1
Host: www.exemple.fr
Content-Type: application/json

{"url": "http://169.254.169.254/latest/meta-data/iam/security-credentials/"}
```

## Pièges courants

- Croire que la faille est sans danger si le serveur n'expose rien : elle sert à atteindre le réseau interne.
- Bloquer seulement « localhost » : 127.0.0.1, [::1], une redirection ou un nom DNS mènent au même endroit.

## À retenir

- Le serveur appelle une URL choisie par l'attaquant.
- Parade : une liste des destinations autorisées.
