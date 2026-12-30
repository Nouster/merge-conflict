---
mot: OFFER
titre: "Offre SDP WebRTC"
niveau: 3
voir_aussi: [BUFFER]
docs:
  - titre: "MDN – RTCPeerConnection.createOffer()"
    url: https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection/createOffer
defis:
  - affirmation: "L'appelant envoie l'offre, et l'appelé répond par une réponse SDP."
    reponse: vrai
    explication: "Les deux côtés échangent des descriptions SDP dans ce sens."
    phrase: "Croire que l'offre et la réponse sont interchangeables : l'appelant envoie l'offre, l'appelé répond."
  - affirmation: "L'appelé crée l'offre, et l'appelant répond par une offre."
    reponse: faux
    explication: "Le rôle d'appelant envoie l'offre ; la réponse est toujours de l'autre pair."
    phrase: "Oublier que l'offre doit être transmise à l'autre pair, sinon rien ne se négocie."
---

## Définition

Une **offre SDP** est la première description envoyée par l'appelant dans une négociation WebRTC : formats, codecs et candidats réseau. L'autre pair répond par une réponse SDP.

## Analogie

Une invitation qui liste ce que l'on sait faire ; le destinataire répond ce qui lui convient.

## En pratique

```javascript
const pc = new RTCPeerConnection();
const offer = await pc.createOffer();
await pc.setLocalDescription(offer);
```

## Pièges courants

- Croire que l'offre et la réponse sont interchangeables : l'appelant envoie l'offre, l'appelé répond.
- Oublier que l'offre doit être transmise à l'autre pair, sinon rien ne se négocie.

## À retenir

- Une offre SDP décrit les codecs et les candidats réseau proposés.
- La réponse SDP est produite par le pair qui reçoit l'offre.
