---
mot: DDOS
titre: DDoS
niveau: 2
voir_aussi: [BRUTEFORCE, CAPTCHA]
docs:
  - titre: Cloudflare – Qu'est-ce qu'une attaque DDoS ?
    url: https://www.cloudflare.com/fr-fr/learning/ddos/what-is-a-ddos-attack/
defis:
  - affirmation: "Un bon serveur suffit à encaisser une attaque DDoS."
    reponse: faux
    explication: "Les plus grosses dépassent plusieurs térabits par seconde : on se protège en amont."
    phrase: "Croire qu'un gros serveur suffit : les plus grosses attaques dépassent plusieurs térabits par seconde ; on se protège en amont (hébergeur, CDN)."
  - affirmation: "Une attaque DDoS ne vole pas de données."
    reponse: vrai
    explication: "Elle rend le service indisponible."
    phrase: "Rendre indisponible, pas voler."
---

## Définition

Un **DDoS** (Distributed Denial of Service, déni de service distribué) **sature** un service avec un flot d'appels venus de **milliers de machines** à la fois, souvent des objets connectés piratés. Le but n'est pas de voler, mais de **rendre le service indisponible**.

## Analogie

Des milliers de personnes qui appellent un restaurant en même temps sans rien commander : les vrais clients n'arrivent plus à réserver.

## En pratique

```http
GET / HTTP/1.1
Host: www.exemple.fr

HTTP/1.1 503 Service Unavailable
Retry-After: 120
```

## Pièges courants

- Croire qu'un gros serveur suffit : les plus grosses attaques dépassent plusieurs térabits par seconde ; on se protège en amont (hébergeur, CDN).
- Bloquer une seule adresse IP : l'attaque en utilise des milliers.

## À retenir

- Rendre indisponible, pas voler.
- Des milliers de machines à la fois.
- Se protéger en amont : hébergeur, CDN, limites de débit.
