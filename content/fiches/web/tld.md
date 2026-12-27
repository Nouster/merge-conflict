---
mot: TLD
titre: TLD
niveau: 1
voir_aussi: [SUBDOMAIN, DOT]
docs:
  - titre: "MDN – Glossaire : TLD"
    url: https://developer.mozilla.org/en-US/docs/Glossary/TLD
defis:
  - affirmation: "Le TLD est le segment le plus à droite d'un nom de domaine."
    reponse: vrai
    explication: "C'est le dernier segment après le dernier point, comme `.fr`."
    phrase: "Le TLD est le segment le plus à droite d'un nom de domaine."
  - affirmation: "Le TLD indique le serveur qui héberge le site."
    reponse: faux
    explication: "Le TLD ne dit pas où sont les serveurs : il relève d'un registre de noms."
    phrase: "Croire que le TLD dit où est hébergé le site : il indique seulement le registre."
---

## Définition

Un **TLD** (Top-Level Domain) est le dernier segment d'un nom de domaine, après le dernier point : `.fr`, `.com`, `.org`. Les TLD sont gérés par l'IANA et ses registres.

## Analogie

Le pays inscrit en dernier sur une enveloppe.

## En pratique

```text
api.exemple.fr
          ^^ TLD
```

## Pièges courants

- Confondre TLD et extension de fichier : `.fr` est une étiquette DNS, pas un type de fichier.
- Croire que le TLD dit où est hébergé le site : il indique seulement le registre.

## À retenir

- Le TLD est le segment le plus à droite d'un nom de domaine.
- Le TLD ne dit pas où sont les serveurs.
