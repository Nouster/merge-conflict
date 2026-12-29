---
mot: FETCH
titre: fetch
niveau: 3
voir_aussi: []
docs:
- titre: Documentation fetch
  url: https://developer.mozilla.org/fr/docs/Web/API/Fetch_API
defis:
- affirmation: Il faut vérifier le statut de la réponse avant de lire les données.
  reponse: vrai
  explication: La promesse de fetch n'est rejetée que si la requête ne peut pas aboutir.
  phrase: La promesse de fetch n'est rejetée que si la requête ne peut pas aboutir.
- affirmation: Avec fetch, une réponse 404 rejette la promesse.
  reponse: faux
  explication: Il faut tester res.ok.
  phrase: 'Croire qu''un 404 rejette la promesse : il faut tester res.ok.'
---

## Définition

fetch est **la fonction native qui envoie une requête HTTP et renvoie une promesse**. Elle remplace XMLHttpRequest avec un code plus lisible.

## Analogie

Commander par coursier, on reçoit un bon de suivi tout de suite et le colis plus tard.

## En pratique

```javascript
const res = await fetch('/api/users');
if (!res.ok) throw new Error(res.status); // un 404 ne rejette pas la promesse
const users = await res.json();
console.log(users);
```

## Pièges courants

- Croire qu'un 404 rejette la promesse : il faut tester res.ok.
- Oublier await devant res.json() : la méthode renvoie elle aussi une promesse.

## À retenir

- La promesse de fetch n'est rejetée que si la requête ne peut pas aboutir.
- La lecture du corps est aussi asynchrone.
