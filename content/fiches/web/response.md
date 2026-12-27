---
mot: RESPONSE
titre: Réponse HTTP
niveau: 1
voir_aussi: [REQUEST, STATUS, CONTENT]
docs:
  - titre: MDN – Response (API Fetch)
    url: https://developer.mozilla.org/en-US/docs/Web/API/Response
defis:
  - affirmation: "fetch ne rejette pas la promesse sur un code 404."
    reponse: vrai
    explication: "La promesse ne rejette que pour une erreur réseau ; c'est à vous de vérifier reponse.ok."
    phrase: "Croire que fetch rejette une erreur 404 : la promesse se résout, c'est à vous de vérifier reponse.ok."
  - affirmation: "Le corps d'une réponse est toujours lu automatiquement avec la réponse."
    reponse: faux
    explication: "Le corps se lit séparément, par exemple avec reponse.json()."
    phrase: "Confondre réponse et corps : le corps se lit séparément, par exemple avec reponse.json()."
---

## Définition

Une **réponse** HTTP est le message renvoyé par le serveur : une ligne de statut (code et phrase), des en-têtes et un corps éventuel. En JavaScript, l'API fetch la représente par un objet Response.

## Analogie

La réponse d'un guichet : un tampon (le code), une note (les en-têtes), le document demandé (le corps).

## En pratique

```javascript
async function charger() {
  const reponse = await fetch("/api/produits");
  console.log(reponse.status); // 200
}
```

## Pièges courants

- Croire que fetch rejette une erreur 404 : la promesse se résout, c'est à vous de vérifier reponse.ok.
- Confondre réponse et corps : le corps se lit séparément, par exemple avec reponse.json().

## À retenir

- Une réponse = code, en-têtes, corps.
- fetch ne rejette pas sur un 404 : vérifiez reponse.ok.
