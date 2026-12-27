---
mot: RECORD
titre: RECORD
niveau: 1
voir_aussi: [CNAME, ZONE]
docs:
  - titre: "MDN – Glossaire : DNS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "A pour IPv4, AAAA pour IPv6."
    reponse: vrai
    explication: "A porte une adresse IPv4 et AAAA une adresse IPv6."
    phrase: "A pour IPv4, AAAA pour IPv6."
  - affirmation: "Un enregistrement TXT règle l'affichage du site dans le navigateur."
    reponse: faux
    explication: "Un TXT porte du texte pour des usages techniques, comme la vérification de domaine, pas la mise en page."
    phrase: "Supposer qu'un TXT est lu par les navigateurs : il sert surtout à la vérification et à la messagerie."
---

## Définition

Un **enregistrement** DNS (resource record) est une ligne d'une zone : `A` pour une IPv4, `AAAA` pour IPv6, `MX` pour le courrier, `TXT` pour du texte libre. Chacun a un nom, un type, une valeur et un TTL.

## Analogie

Une fiche d'annuaire : nom, type de numéro, numéro et durée de validité.

## En pratique

```text
exemple.fr.   3600  IN  A   203.0.113.10
exemple.fr.   3600  IN  MX  10 mail.exemple.fr.
```

## Pièges courants

- Confondre un A et un AAAA : le premier est une IPv4, le second une IPv6.
- Supposer qu'un TXT est lu par les navigateurs : il sert surtout à la vérification et à la messagerie.

## À retenir

- A pour IPv4, AAAA pour IPv6.
- Un enregistrement a un nom, un type, une valeur et un TTL.
