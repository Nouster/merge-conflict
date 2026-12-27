---
mot: CHARLES
titre: "Proxy de débogage"
niveau: 3
voir_aussi: [HAR]
docs:
  - titre: "Charles – Documentation"
    url: https://www.charlesproxy.com/documentation/
defis:
  - affirmation: "Charles affiche les requêtes et réponses HTTP(S) d'une application en passant par un proxy."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Charles affiche les requêtes et réponses HTTP(S) d'une application en passant par un proxy."
    phrase: "Charles affiche les requêtes et réponses HTTP(S) d'une application en passant par un proxy."
  - affirmation: "Charles lit le HTTPS sans qu'aucun certificat ne soit installé."
    reponse: faux
    explication: "Sans son certificat racine installé, le client refuse la connexion HTTPS interceptée."
    phrase: "Oublier d'installer le certificat de Charles : le HTTPS apparaît alors en erreur de certificat."
---

## Définition

**Charles** est un proxy de débogage HTTP(S) : il se place entre l'application et le serveur, et affiche les requêtes et réponses. Pour lire le HTTPS, il faut installer son certificat racine sur l'appareil testé.

## Analogie

Un facteur qui ouvre et lit chaque lettre avant de la transmettre, avec ton accord.

## En pratique

```text
GET https://api.exemple.fr/v1/produits   200   12 ms
POST https://api.exemple.fr/v1/panier    401    8 ms
```

## Pièges courants

- Oublier d'installer le certificat de Charles : le HTTPS apparaît alors en erreur de certificat.
- Laisser le proxy activé après les tests : tout le trafic de la machine passe alors par lui.

## À retenir

- Charles affiche les requêtes et réponses HTTP(S) d'une application en passant par un proxy.
- Le HTTPS n'est lisible qu'après installation du certificat racine de Charles.
