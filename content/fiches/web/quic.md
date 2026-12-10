---
mot: QUIC
titre: QUIC et HTTP/3
niveau: 3
voir_aussi: [HTTP, MULTIPLEXAGE, LATENCE]
docs:
  - titre: "MDN – Glossaire : QUIC"
    url: https://developer.mozilla.org/fr/docs/Glossary/QUIC
defis:
  - affirmation: "QUIC fonctionne au-dessus de TCP."
    reponse: faux
    explication: "Il passe par UDP."
    phrase: "QUIC passe par UDP et porte HTTP/3."
  - affirmation: "Avec QUIC, un paquet perdu ne bloque que son propre flux."
    reponse: vrai
    explication: "Les autres continuent."
    phrase: "Un paquet perdu ne bloque que son propre flux."
---

## Définition

**QUIC** est un protocole de transport construit sur **UDP**, qui porte **HTTP/3**. Il intègre le chiffrement TLS 1.3, ouvre une connexion en moins d'allers-retours, et isole chaque flux : un paquet perdu ne bloque plus toutes les requêtes en cours.

## Analogie

Plusieurs files de péage indépendantes : une voiture en panne ne bloque que sa file.

## En pratique

```bash
curl --http3 -I https://exemple.fr
```

## Pièges courants

- Bloquer tout l'UDP sur un pare-feu et priver les visiteurs de HTTP/3.
- Croire que HTTP/3 change la façon d'écrire une API : méthodes et codes restent les mêmes.

## À retenir

- QUIC passe par UDP et porte HTTP/3.
- Un paquet perdu ne bloque que son propre flux.
