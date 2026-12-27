---
mot: DOMAIN
titre: "Nom de domaine"
niveau: 1
voir_aussi: [SSH, URL, HEALTH]
docs:
  - titre: "MDN – Nom de domaine"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Domain_name
defis:
  - affirmation: "Un nom de domaine se renouvelle."
    reponse: vrai
    explication: "On le loue et on le relie à un serveur par le DNS."
    phrase: "Nom loué d'un site."
  - affirmation: "Un domaine acheté appartient pour toujours à son acheteur."
    reponse: faux
    explication: "Un domaine expiré peut être repris par un inconnu."
    phrase: "On ne l'achète pas pour toujours : il faut le renouveler."
---

## Définition

Un **domaine** est le nom lisible d'un site. On le loue et on le relie à un serveur par le DNS.

## Analogie

L'enseigne d'une boutique, liée à son adresse.

## En pratique

```text
api.example.com.  CNAME  lb.example.net.
```

## Pièges courants

- On ne l'achète pas pour toujours : il faut le renouveler.
- Un domaine expiré peut être repris par un inconnu.

## À retenir

- Nom loué d'un site.
- Relié à une IP par le DNS.
