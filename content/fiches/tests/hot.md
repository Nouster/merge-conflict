---
mot: HOT
titre: "Code chaud et rechargement à chaud"
niveau: 3
voir_aussi: [HOTSPOT, RELOAD, WARMUP]
docs:
  - titre: "Vite – Features"
    url: https://vite.dev/guide/features
defis:
  - affirmation: "La JVM compile en priorité les méthodes exécutées souvent."
    reponse: vrai
    explication: "C'est le rôle de HotSpot."
    phrase: "*Hot code* : exécuté très souvent."
  - affirmation: "Un rechargement à chaud repart toujours d'un état neuf."
    reponse: faux
    explication: "De l'état peut être conservé."
    phrase: "Croire qu'un rechargement à chaud repart d'un état neuf."
---

## Définition

**Hot** veut dire **pendant que ça tourne** : le *hot reload* remplace du code sans tout relancer. En performance, du code *hot* est du code exécuté très souvent.

## Analogie

Changer une roue pendant que le manège continue de tourner.

## En pratique

```javascript
if (import.meta.hot) {
  import.meta.hot.accept(); // le module se remplace sans recharger la page
}
```

## Pièges courants

- Mesurer une performance avant que le code chaud soit compilé.
- Croire qu'un rechargement à chaud repart d'un état neuf.

## À retenir

- *Hot reload* : remplacer sans redémarrer.
- *Hot code* : exécuté très souvent.
