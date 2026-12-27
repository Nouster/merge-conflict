---
mot: "UNTIL"
titre: "Borne de fin"
niveau: 2
voir_aussi: [SINCE, RANGE]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
defis:
  - reponse: vrai
    affirmation: "Le paramètre since fixe le début, et il se combine avec until."
    explication: "until borne la fin ; combiné à since, il délimite un intervalle."
    phrase: "Le paramètre since fixe le début, et il se combine avec until."
  - reponse: faux
    affirmation: "Le paramètre until désigne toujours le début d'une période."
    explication: "until désigne la fin de la période, since le début."
    phrase: "Ne pas confondre until et since : until fixe la fin d'une période, since son début."
---

## Définition

Le paramètre **until** borne la fin d'une période dans une requête, en face de `since` qui borne le début. Il sert à demander, par exemple, les événements jusqu'à une date donnée.

## Analogie

C'est la date d'échéance écrite au bas d'un contrat : elle clôt la période.

## En pratique

```javascript
const url = new URL("https://api.example.com/logs");
url.searchParams.set("since", "2026-01-01");
url.searchParams.set("until", "2026-01-31");
```

## Pièges courants

- Ne pas confondre until et since : until fixe la fin d'une période, since son début.
- Une API doit préciser si la date de fin est incluse ou exclue, sinon le résultat varie.

## À retenir

- Le paramètre until fixe la fin d'une période demandée.
- Le paramètre since fixe le début, et il se combine avec until.
