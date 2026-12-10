---
mot: PORTAIL
titre: Portail développeur
niveau: 2
voir_aussi: [DOCUMENTATION, SANDBOX, EXEMPLE]
docs:
  - titre: "Google – Apigee : portails développeurs"
    url: https://cloud.google.com/apigee/docs/api-platform/publish/intro-portals?hl=fr
defis:
  - affirmation: "Un portail développeur ne contient que la référence des adresses."
    reponse: faux
    explication: "Il réunit aussi clés, guides et exemples."
    phrase: "Un portail réunit doc, guides, exemples et clés."
  - affirmation: "On y obtient souvent sa clé d'API."
    reponse: vrai
    explication: "Sans écrire à l'équipe."
    phrase: "On y obtient souvent sa clé d'API soi-même."
---

## Définition

Un **portail développeur** est le site qui réunit tout ce qu'il faut pour utiliser une API publique : **documentation**, guides de démarrage, exemples, accès à la **sandbox** et création des **clés d'API**.

## Analogie

L'accueil d'un parc d'attractions : plan, horaires et billets au même endroit.

## En pratique

```http
GET /docs HTTP/1.1
Host: developpeurs.exemple.fr
```

## Pièges courants

- Disperser la doc entre un wiki, un PDF et des courriels.
- Obliger à écrire à l'équipe pour obtenir une clé de test.

## À retenir

- Un portail réunit doc, guides, exemples et clés.
- On y obtient souvent sa clé d'API soi-même.
