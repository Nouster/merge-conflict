---
mot: ONLINE
titre: En ligne
niveau: 1
voir_aussi: [OFFLINE, NETWORK, PING]
docs:
  - titre: MDN – Navigator.onLine
    url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine
defis:
  - affirmation: "Un appareil peut être en ligne sans pouvoir atteindre Internet."
    reponse: vrai
    explication: "Un réseau local peut fonctionner sans sortie vers le web."
    phrase: "Croire que « en ligne » veut dire Internet joignable : le réseau local peut marcher sans sortie."
  - affirmation: "Un site en ligne répond toujours correctement à chaque requête."
    reponse: faux
    explication: "Un site peut être joignable et répondre par une erreur, comme un 503."
    phrase: "Confondre en ligne et site disponible : une page peut être en ligne mais répondre 503."
---

## Définition

Un appareil est **en ligne** (online) quand il est **connecté au réseau**. L'état est exposé par navigator.onLine, qui ne garantit pas qu'Internet réponde.

## Analogie

Un téléphone qui affiche du réseau : il peut appeler, mais le correspondant peut être occupé.

## En pratique

```javascript
window.addEventListener("online", () => {
  console.log("Connexion rétablie");
});
```

## Pièges courants

- Croire que « en ligne » veut dire Internet joignable : le réseau local peut marcher sans sortie.
- Confondre en ligne et site disponible : une page peut être en ligne mais répondre 503.

## À retenir

- En ligne = connecté au réseau.
- L'événement online signale le retour de la connexion.
