---
mot: DOMAIN
titre: "Nom de domaine"
niveau: 1
voir_aussi: [URL, SPOOFING, LINK]
docs:
  - titre: Cybermalveillance – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Un cadenas garantit qu'on est sur le bon domaine."
    reponse: faux
    explication: "Un faux site peut aussi avoir un certificat."
    phrase: "Le domaine indique à qui appartient réellement le site."
  - affirmation: "`exernple.fr` peut passer pour `exemple.fr` à l'œil pressé."
    reponse: vrai
    explication: "« rn » ressemble à « m »."
    phrase: "Une lettre changée suffit à créer un faux domaine."
---

## Définition

Un **domain** (nom de domaine) est le **nom réservé qui identifie un site**, comme `exemple.fr`. Les escrocs en enregistrent de très ressemblants.

## Analogie

L'enseigne d'une boutique : une copie proche peut tromper le passant.

## En pratique

```bash
# Consulter la date de création d'un domaine
whois exemple.fr
```

## Pièges courants

- Se fier au nom affiché dans un courriel plutôt qu'au domaine.
- Croire que le cadenas prouve que le domaine est le bon.

## À retenir

- Le domaine indique à qui appartient réellement le site.
- Une lettre changée suffit à créer un faux domaine.
