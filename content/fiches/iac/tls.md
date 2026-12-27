---
mot: TLS
titre: TLS
niveau: 1
voir_aussi: [HTTPS, DNS, SSH]
docs:
  - titre: RFC 8446 – TLS 1.3
    url: https://datatracker.ietf.org/doc/html/rfc8446
defis:
  - affirmation: "Une connexion TLS garantit que le site visité est honnête."
    reponse: faux
    explication: "Elle chiffre et authentifie le nom, pas les intentions."
    phrase: "Croire que TLS rend un site fiable : il protège la liaison, pas les intentions."
  - affirmation: "TLS est le successeur de SSL."
    reponse: vrai
    explication: "SSL est abandonné, le nom reste dans le langage courant."
    phrase: "TLS a remplacé SSL."
---

## Définition

**TLS** **chiffre** les échanges sur le réseau et permet de vérifier l'**identité du serveur** grâce à un certificat.

## Analogie

Une enveloppe scellée avec une pièce d'identité du destinataire : personne ne lit en route.

## En pratique

```bash
# affiche le certificat présenté par le serveur
openssl s_client -connect exemple.fr:443
```

## Pièges courants

- Croire que TLS rend un site fiable : il protège la liaison, pas les intentions.
- Laisser expirer un certificat : les clients refusent alors la connexion.

## À retenir

- TLS a remplacé SSL.
- Il chiffre et authentifie le serveur.
