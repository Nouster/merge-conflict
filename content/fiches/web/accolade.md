---
mot: ACCOLADE
titre: Accolades en JSON
niveau: 1
voir_aussi: [JSON, IMBRIQUE, SYNTAXE]
docs:
  - titre: MDN – Travailler avec JSON
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON
defis:
  - affirmation: "Les accolades délimitent un tableau en JSON."
    reponse: faux
    explication: "Ce sont les crochets."
    phrase: "Accolades pour un objet, crochets pour un tableau."
  - affirmation: "Chaque accolade ouvrante doit avoir sa fermante."
    reponse: vrai
    explication: "Sinon le document est refusé."
    phrase: "Chaque accolade ouvrante doit avoir sa fermante."
---

## Définition

Les **accolades** `{` et `}` ouvrent et ferment un **objet** JSON. Les crochets `[` et `]`, eux, délimitent un tableau. Chaque accolade ouverte doit être refermée, dans le bon ordre.

## Analogie

Les parenthèses d'une phrase : on en ouvre une, il faut la fermer.

## En pratique

```json
{ "livre": { "titre": "Dune" }, "tags": ["sf"] }
```

## Pièges courants

- Oublier une accolade fermante dans un objet imbriqué.
- Confondre accolades (objet) et crochets (tableau).

## À retenir

- Chaque accolade ouvrante doit avoir sa fermante.
- Accolades pour un objet, crochets pour un tableau.
