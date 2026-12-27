---
mot: STUN
titre: "Serveur STUN"
niveau: 3
voir_aussi: [TUNNEL]
docs:
  - titre: "MDN – Glossaire : STUN"
    url: https://developer.mozilla.org/en-US/docs/Glossary/STUN
defis:
  - affirmation: "STUN aide un client à découvrir son adresse publique derrière un NAT."
    reponse: vrai
    explication: "Le texte de la fiche le dit : STUN aide un client à découvrir son adresse publique derrière un NAT."
    phrase: "STUN aide un client à découvrir son adresse publique derrière un NAT."
  - affirmation: "STUN transporte le flux vidéo entre les deux pairs en permanence."
    reponse: faux
    explication: "Le flux passe en direct ; STUN ne sert qu'à découvrir l'adresse, TURN relaie si besoin."
    phrase: "Croire que STUN relaie le flux : il ne fait que découvrir l'adresse, le trafic passe ensuite en direct."
---

## Définition

Un serveur **STUN** indique à un client son adresse publique, telle qu'elle apparaît derrière un NAT. Il sert surtout en WebRTC pour trouver les candidats de connexion directe entre pairs.

## Analogie

Un guichet qui répond : « voilà l'adresse sous laquelle tu apparais à l'extérieur ».

## En pratique

```javascript
const pc = new RTCPeerConnection({
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
});
```

## Pièges courants

- Croire que STUN relaie le flux : il ne fait que découvrir l'adresse, le trafic passe ensuite en direct.
- Confondre STUN et TURN : TURN relaie tout le trafic quand la connexion directe est impossible.

## À retenir

- STUN aide un client à découvrir son adresse publique derrière un NAT.
- En WebRTC, STUN sert à trouver les candidats de connexion ; TURN sert de relais.
