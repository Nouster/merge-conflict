---
mot: RECONNECT
titre: "RECONNECT : rétablir une connexion coupée"
niveau: 3
voir_aussi: [IDLE, SOCKETIO]
docs:
  - titre: "Socket.IO – documentation officielle"
    url: https://socket.io/docs/v4/
defis:
  - affirmation: "Un client doit attendre de plus en plus longtemps entre deux tentatives."
    reponse: vrai
    explication: "Ce backoff évite de saturer le serveur après une panne."
    phrase: "Un client doit reconnecter avec un délai croissant."
  - affirmation: "Une reconnexion restitue automatiquement les messages envoyés pendant la coupure."
    reponse: faux
    explication: "Le lien revient, mais les messages manqués ne sont pas rejoués sans mécanisme dédié."
    phrase: "Oublier de rejouer l'état manqué : une reconnexion rétablit le lien, pas les messages perdus pendant la coupure."
---

## Définition

**Reconnecter** consiste à rétablir une connexion coupée sans que l'utilisateur recharge la page. Un bon client attend de plus en plus longtemps entre deux tentatives (backoff exponentiel), pour ne pas écraser le serveur.

## Analogie

Recomposer un numéro après une ligne coupée : on attend un peu plus à chaque essai.

## En pratique

```javascript
let delai = 1000;
function reconnecter() {
  setTimeout(() => ouvrir(), delai);
  delai = Math.min(delai * 2, 30000);
}
```

## Pièges courants

- Reconnecter en boucle sans délai : chaque client relance d'un coup et sature le serveur.
- Oublier de rejouer l'état manqué : une reconnexion rétablit le lien, pas les messages perdus pendant la coupure.

## À retenir

- Un client doit reconnecter avec un délai croissant.
- Une reconnexion ne rejoue pas les messages manqués sans mécanisme dédié.
