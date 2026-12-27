---
mot: USERS
titre: "Utilisateurs virtuels"
niveau: 3
voir_aussi: [LOAD, STRESS, SESSIONS, LATENCY]
docs:
  - titre: "Grafana k6 – Scenarios"
    url: https://grafana.com/docs/k6/latest/using-k6/scenarios/
defis:
  - affirmation: "Le débit dépend aussi de la vitesse des réponses."
    reponse: vrai
    explication: "Un utilisateur attend la réponse avant de continuer."
    phrase: "Le débit dépend aussi de la vitesse des réponses."
  - affirmation: "Cinquante utilisateurs virtuels font toujours cinquante requêtes par seconde."
    reponse: faux
    explication: "Ce sont deux mesures différentes."
    phrase: "Confondre nombre d'utilisateurs et requêtes par seconde."
---

## Définition

Les utilisateurs virtuels sont **des exécutions parallèles qui imitent des personnes** pendant un test de charge. Leur nombre et leur rythme définissent la pression.

## Analogie

Des figurants envoyés ensemble dans un magasin pour voir si les caisses tiennent.

## En pratique

```javascript
import http from 'k6/http';
import { sleep } from 'k6';

export const options = { vus: 50, duration: '1m' };

export default function () {
  http.get('http://localhost:8080/products');
  sleep(1); // temps de réflexion d'un humain
}
```

## Pièges courants

- Supprimer les temps de pause et simuler une charge irréaliste.
- Confondre nombre d'utilisateurs et requêtes par seconde.

## À retenir

- Les temps de pause rendent la charge réaliste.
- Le débit dépend aussi de la vitesse des réponses.
