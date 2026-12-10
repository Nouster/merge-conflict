---
mot: POLLING
titre: Polling
niveau: 3
voir_aussi: [LONGPOLLING, SSE, RATELIMIT]
docs:
  - titre: MDN – Utiliser les évènements envoyés par le serveur
    url: https://developer.mozilla.org/fr/docs/Web/API/Server-sent_events/Using_server-sent_events
defis:
  - affirmation: "Le polling est instantané."
    reponse: faux
    explication: "Il y a un retard jusqu'à la prochaine question."
    phrase: "Le polling ajoute un retard jusqu'à la question suivante."
  - affirmation: "Le polling marche partout, sans rien de spécial côté serveur."
    reponse: vrai
    explication: "Ce sont des requêtes ordinaires."
    phrase: "Il marche partout, avec des requêtes ordinaires."
---

## Définition

Le **polling** consiste à **redemander régulièrement** au serveur « du nouveau ? », par exemple toutes les cinq secondes. C'est simple et compatible partout, mais il y a un **retard** et beaucoup de requêtes pour rien.

## Analogie

L'enfant à l'arrière de la voiture : « on est arrivés ? », toutes les cinq minutes.

## En pratique

```javascript
setInterval(async () => {
  const rep = await fetch("/commandes/12/statut");
  console.log(await rep.json());
}, 5000);
```

## Pièges courants

- Interroger toutes les 100 ms et saturer le serveur.
- Oublier d'arrêter le polling quand l'onglet est fermé ou caché.

## À retenir

- Le polling ajoute un retard jusqu'à la question suivante.
- Il marche partout, avec des requêtes ordinaires.
