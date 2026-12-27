---
mot: "BEACON"
titre: "sendBeacon"
niveau: 3
voir_aussi: [SPA]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/Beacon_API
defis:
  - reponse: vrai
    affirmation: "`sendBeacon` est pensé pour la fermeture de page, quand un `fetch` peut être annulé."
    explication: "Le navigateur garde la requête même si la page disparaît."
    phrase: "`sendBeacon` est pensé pour la fermeture de page, quand un `fetch` peut être annulé."
  - reponse: faux
    affirmation: "`sendBeacon` renvoie la réponse complète du serveur."
    explication: "`sendBeacon` ne renvoie qu'un booléen : la réponse n'est pas lisible."
    phrase: "Son envoi ne bloque ni la navigation ni le déchargement de la page."
---

## Définition

**`navigator.sendBeacon()`** envoie des données en arrière-plan sans attendre de réponse, même quand la page se ferme. Le navigateur met la requête en file, sans la bloquer.

## Analogie

Une bouteille à la mer : on envoie le message sans attendre la réponse.

## En pratique

```javascript
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    navigator.sendBeacon('/analytics', JSON.stringify({ page: location.pathname }));
  }
});
```

## Pièges courants

- `sendBeacon` ne renvoie qu'un booléen : la réponse du serveur n'est pas lisible.
- Il envoie en POST, avec un volume limité : ce n'est pas un téléchargement.

## À retenir

- `sendBeacon` est pensé pour la fermeture de page, quand un `fetch` peut être annulé.
- Son envoi ne bloque ni la navigation ni le déchargement de la page.
