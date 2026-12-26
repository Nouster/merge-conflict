---
mot: RPC
titre: "Appel de procédure distante"
niveau: 2
voir_aussi: [SOAP, WSDL]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Un appel distant doit gérer les erreurs réseau, contrairement à un appel local."
    reponse: vrai
    explication: "Le réseau peut échouer ou dépasser un délai, ce qu'un appel local ne fait pas."
    phrase: "Cacher le réseau derrière une fonction : les erreurs réseau doivent rester gérées."
  - affirmation: "Un appel RPC se comporte exactement comme un appel local, sans aucun risque d'échec."
    reponse: faux
    explication: "Le réseau peut échouer, ce qui rend l'appel distant moins fiable qu'un appel local."
    phrase: "Croire qu'un appel distant se comporte comme un appel local : il peut échouer par délai dépassé."
---

## Définition

Un **RPC** (appel de procédure distante) permet d'appeler une fonction située sur une autre machine comme si elle était locale. Le framework sérialise les arguments, transporte la requête et renvoie le résultat.

## Analogie

Commander un plat par téléphone : on demande ce qu'on veut, la cuisine s'occupe du reste.

## En pratique

```javascript
async function demo() {
  const total = await calculatrice.additionner(2, 3);
  console.log(total);
}
```

## Pièges courants

- Croire qu'un appel distant se comporte comme un appel local : il peut échouer par délai dépassé.
- Cacher le réseau derrière une fonction : les erreurs réseau doivent rester gérées.

## À retenir

- Un RPC appelle une fonction distante.
- Le réseau reste une source d'échec.
