---
mot: THINK
titre: Think time
niveau: 2
voir_aussi: [LOAD, SLEEP, PAUSE]
docs:
  - titre: "k6 – sleep()"
    url: https://grafana.com/docs/k6/latest/javascript-api/k6/sleep/
defis:
  - affirmation: "Varier la durée des pauses rend la charge plus réaliste."
    reponse: vrai
    explication: "Les humains n'ont pas tous le même rythme."
    phrase: "Une durée variable est plus réaliste."
  - affirmation: "La pause sert à laisser le serveur se refroidir."
    reponse: faux
    explication: "Elle imite l'utilisateur."
    phrase: "La pause imite la réflexion d'un utilisateur."
---

## Définition

Le **think time** est le temps qu'un utilisateur passe à lire ou réfléchir entre deux actions. Un test de charge le simule par une **pause**, pour reproduire un trafic réaliste.

## Analogie

Au restaurant, les clients ne commandent pas sans arrêt : ils mangent entre deux plats.

## En pratique

```javascript
import http from 'k6/http';
import { sleep } from 'k6';

export default function () {
  http.get('https://test.k6.io/');
  sleep(3 + Math.random() * 2); // think time : 3 à 5 secondes
}
```

## Pièges courants

- Enchaîner les requêtes sans pause : la charge ne ressemble plus à la réalité.
- Utiliser la même pause fixe partout : les utilisateurs agissent alors en rythme.

## À retenir

- La pause imite la réflexion d'un utilisateur.
- Une durée variable est plus réaliste.
