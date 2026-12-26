---
mot: ICE
titre: "Connectivité interactive"
niveau: 3
voir_aussi: [PEER, SNI]
docs:
  - titre: "MDN – Glossaire : ICE"
    url: https://developer.mozilla.org/en-US/docs/Glossary/ICE
defis:
  - affirmation: "TURN est utilisé pour chaque connexion WebRTC."
    reponse: faux
    explication: "TURN n'est un relais que si le chemin direct échoue."
    phrase: "Croire que TURN est toujours utilisé : c'est un relais, pris seulement si le chemin direct échoue."
  - affirmation: "STUN donne l'adresse publique, TURN relaie en dernier recours."
    reponse: vrai
    explication: "ICE combine ces deux outils pour établir la connexion."
    phrase: "STUN donne l'adresse publique, TURN relaie en dernier recours."
---

## Définition

**ICE** est la procédure WebRTC qui recense les adresses possibles (candidats) de chaque pair, puis teste les chemins pour choisir le meilleur. Elle utilise STUN pour connaître son adresse publique et TURN en dernier recours.

## Analogie

Un déménagement : on essaie plusieurs itinéraires, et on garde celui qui passe réellement.

## En pratique

```javascript
pc.onicecandidate = (event) => {
  if (event.candidate) console.log(event.candidate.candidate);
};
```

## Pièges courants

- Croire que TURN est toujours utilisé : c'est un relais, pris seulement si le chemin direct échoue.
- Oublier que les candidats sont testés, pas simplement lus.

## À retenir

- ICE teste les candidats et garde le meilleur chemin.
- STUN donne l'adresse publique, TURN relaie en dernier recours.
