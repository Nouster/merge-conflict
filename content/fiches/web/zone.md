---
mot: ZONE
titre: ZONE
niveau: 1
voir_aussi: [RECORD, SUBDOMAIN]
docs:
  - titre: "MDN – Glossaire : DNS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "Un sous-domaine délégué sort de la zone parente."
    reponse: vrai
    explication: "Le sous-domaine est géré par un autre serveur, il relève d'une autre zone."
    phrase: "Un sous-domaine délégué sort de la zone parente."
  - affirmation: "Modifier une zone sans toucher son numéro de série suffit à la propager."
    reponse: faux
    explication: "Les serveurs secondaires se fient au numéro de série : sans l'augmenter, ils ne mettent pas à jour."
    phrase: "Modifier une zone sans incrémenter son numéro de série : les serveurs secondaires ne voient pas le changement."
---

## Définition

Une **zone** DNS est la partie de l'espace de noms qu'un serveur administre : elle regroupe les enregistrements (A, CNAME, MX…) d'un domaine, sauf les sous-domaines délégués à un autre serveur.

## Analogie

Le cadastre d'une commune : il décrit les parcelles qui relèvent d'une même mairie.

## En pratique

```text
$ORIGIN exemple.fr.
api   IN  A      203.0.113.10
www   IN  CNAME  exemple.fr.
```

## Pièges courants

- Modifier une zone sans incrémenter son numéro de série : les serveurs secondaires ne voient pas le changement.
- Croire qu'une zone DNS ne contient que des adresses IP : elle contient tous types d'enregistrements.

## À retenir

- Un sous-domaine délégué sort de la zone parente.
- Une zone regroupe les enregistrements qu'un serveur administre.
