---
mot: MULTIPLEXAGE
titre: Multiplexage HTTP/2
niveau: 3
voir_aussi: [HTTP, KEEPALIVE, QUIC]
docs:
  - titre: "MDN – Glossaire : HTTP 2"
    url: https://developer.mozilla.org/fr/docs/Glossary/HTTP_2
defis:
  - affirmation: "En HTTP/2, chaque fichier a besoin de sa propre connexion."
    reponse: faux
    explication: "Une seule connexion les porte tous."
    phrase: "Une seule connexion HTTP/2 porte plusieurs requêtes en même temps."
  - affirmation: "Avec HTTP/2, regrouper tous les fichiers en un seul est moins utile."
    reponse: vrai
    explication: "Les petites requêtes coûtent peu."
    phrase: "Regrouper tous les fichiers en un seul devient moins utile."
---

## Définition

Le **multiplexage** envoie **plusieurs requêtes en même temps** sur **une seule connexion**, en découpant chaque échange en trames entremêlées. C'est l'apport majeur de HTTP/2 : plus besoin d'ouvrir six connexions ni de tout fusionner en un seul fichier.

## Analogie

Une autoroute à plusieurs voies au lieu d'une route où chacun attend son tour.

## En pratique

```bash
curl --http2 -I https://exemple.fr
# HTTP/2 200
```

## Pièges courants

- Garder les vieilles astuces de HTTP/1.1 (découper les domaines) qui gênent HTTP/2.
- Croire que HTTP/2 résout tout : un paquet perdu bloque encore la connexion TCP.

## À retenir

- Une seule connexion HTTP/2 porte plusieurs requêtes en même temps.
- Regrouper tous les fichiers en un seul devient moins utile.
