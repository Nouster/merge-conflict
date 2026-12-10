---
mot: CENTAINE
titre: Familles de codes (2xx, 4xx, 5xx)
niveau: 1
voir_aussi: [STATUT, INTERNE, BADREQUEST]
docs:
  - titre: MDN – Codes de statut HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status
defis:
  - affirmation: "Un code 4xx signale une erreur du serveur."
    reponse: faux
    explication: "4xx : erreur du client ; 5xx : erreur du serveur."
    phrase: "4xx : erreur du client ; 5xx : erreur du serveur."
  - affirmation: "Le premier chiffre d'un code suffit à connaître sa famille."
    reponse: vrai
    explication: "2 réussi, 3 redirection…"
    phrase: "Le premier chiffre d'un code suffit à connaître sa famille."
---

## Définition

Le chiffre des **centaines** d'un code de statut dit sa **famille** : 1xx information, **2xx réussite**, **3xx redirection**, **4xx erreur du client**, **5xx erreur du serveur**. Un client qui ne connaît pas un code précis le traite comme sa famille.

## Analogie

Les codes postaux : le début dit déjà le département.

## En pratique

```javascript
const famille = (code) => ["", "info", "réussite", "redirection", "erreur client", "erreur serveur"][Math.floor(code / 100)];
console.log(famille(404)); // « erreur client »
```

## Pièges courants

- Ne tester que `=== 200` et rater les autres réussites, comme 201 ou 204.
- Tout traiter comme une erreur serveur dès que ce n'est pas 200.

## À retenir

- 4xx : erreur du client ; 5xx : erreur du serveur.
- Le premier chiffre d'un code suffit à connaître sa famille.
