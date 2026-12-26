---
mot: URN
titre: URN
niveau: 1
voir_aussi: [SCHEME, RECORD]
docs:
  - titre: "MDN – Glossaire : URN"
    url: https://developer.mozilla.org/en-US/docs/Glossary/URN
defis:
  - affirmation: "Un URN identifie, une URL localise."
    reponse: vrai
    explication: "Un URN nomme la ressource, une URL indique où la trouver."
    phrase: "Un URN identifie, une URL localise."
  - affirmation: "Un URN permet de télécharger la ressource."
    reponse: faux
    explication: "Un URN nomme la ressource : il ne dit pas où la trouver."
    phrase: "Croire qu'un URN permet de télécharger la ressource : il la nomme, il ne l'adresse pas."
---

## Définition

Un **URN** (Uniform Resource Name) est un nom qui identifie une ressource sans indiquer son emplacement : `urn:isbn:0451450523`.

## Analogie

Le numéro d'un livre : il identifie l'ouvrage, pas la librairie où le trouver.

## En pratique

```text
urn:isbn:0451450523
urn:ietf:rfc:8141
```

## Pièges courants

- Croire qu'un URN permet de télécharger la ressource : il la nomme, il ne l'adresse pas.
- Confondre URN et URL : une URL dit où aller, un URN dit quoi.

## À retenir

- Un URN identifie, une URL localise.
- Le schéma d'un URN est toujours urn:.
