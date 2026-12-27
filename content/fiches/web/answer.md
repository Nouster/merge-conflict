---
mot: ANSWER
titre: "ANSWER : réponse SDP"
niveau: 3
voir_aussi: [SDP, CANDIDATE]
docs:
  - titre: "MDN – RTCSessionDescription"
    url: https://developer.mozilla.org/en-US/docs/Web/API/RTCSessionDescription
defis:
  - affirmation: "La réponse WebRTC ne peut être créée qu'après que l'offre a été appliquée."
    reponse: vrai
    explication: "createAnswer suppose une description distante déjà posée par setRemoteDescription."
    phrase: "La réponse ne se crée qu'après avoir appliqué l'offre reçue."
  - affirmation: "La réponse est une offre renvoyée à l'identique par l'appelant."
    reponse: faux
    explication: "La réponse est un SDP distinct, qui accepte l'offre et choisit les paramètres."
    phrase: "Créer la réponse avant `setRemoteDescription` : sans offre appliquée, `createAnswer` échoue."
---

## Définition

La **réponse** (ANSWER) est le SDP renvoyé par l'appelé après avoir reçu l'offre. Elle complète la négociation : les deux pairs connaissent alors les codecs et adresses à utiliser.

## Analogie

La réponse à un appel qui confirme le rendez-vous, avec ses modalités.

## En pratique

```javascript
await pc.setRemoteDescription(offre);
const reponse = await pc.createAnswer();
await pc.setLocalDescription(reponse);
```

## Pièges courants

- Créer la réponse avant `setRemoteDescription` : sans offre appliquée, `createAnswer` échoue.
- Oublier `setLocalDescription` après `createAnswer` : la session locale reste dans un état incomplet.

## À retenir

- La réponse est un SDP envoyé par l'appelé après l'offre.
- La réponse ne se crée qu'après avoir appliqué l'offre reçue.
