---
mot: OFFLINE
titre: Hors ligne
niveau: 1
voir_aussi: [ONLINE, NETWORK, CACHE]
docs:
  - titre: MDN – Navigator.onLine
    url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine
defis:
  - affirmation: "navigator.onLine peut rester à true alors qu'Internet ne répond pas."
    reponse: vrai
    explication: "La valeur indique seulement qu'une interface réseau est active, pas que le web répond."
    phrase: "Croire que onLine vaut true prouve l'accès à Internet : une box sans sortie peut rester « en ligne »."
  - affirmation: "Le passage hors ligne est impossible à détecter dans le navigateur."
    reponse: faux
    explication: "Les événements offline et online signalent ces changements."
    phrase: "Oublier d'écouter les événements online et offline, et ne jamais prévenir l'utilisateur."
---

## Définition

Un appareil est **hors ligne** (offline) quand il n'a **aucune connexion** au réseau. Le navigateur expose cet état via navigator.onLine, mais ce booléen ne dit pas si Internet répond vraiment.

## Analogie

Un téléphone en mode avion : il fonctionne, mais rien ne sort.

## En pratique

```javascript
if (!navigator.onLine) {
  console.log("Hors ligne : affichage du cache");
}
```

## Pièges courants

- Croire que onLine vaut true prouve l'accès à Internet : une box sans sortie peut rester « en ligne ».
- Oublier d'écouter les événements online et offline, et ne jamais prévenir l'utilisateur.

## À retenir

- navigator.onLine indique une interface réseau active, pas l'accès à Internet.
- Les événements online et offline signalent les changements.
