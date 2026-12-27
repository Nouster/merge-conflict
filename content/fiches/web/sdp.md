---
mot: SDP
titre: "SDP : description de session"
niveau: 3
voir_aussi: [ANSWER, CANDIDATE]
docs:
  - titre: "MDN – Glossaire : SDP"
    url: https://developer.mozilla.org/en-US/docs/Glossary/SDP
defis:
  - affirmation: "Une offre WebRTC est un texte décrivant la session, avec des lignes du type clé=valeur."
    reponse: vrai
    explication: "Le SDP est un format texte, lisible directement."
    phrase: "Le SDP est un texte de lignes `clé=valeur` décrivant une session WebRTC."
  - affirmation: "Le SDP transporte les flux audio et vidéo eux-mêmes."
    reponse: faux
    explication: "Les médias passent ensuite par RTP ; le SDP ne fait que les décrire."
    phrase: "Croire que le SDP transporte la voix : il ne décrit la session, les médias passent ensuite par RTP."
---

## Définition

Le **SDP** (Session Description Protocol) est un texte qui décrit une session WebRTC : codecs, formats et paramètres. Une offre et une réponse en contiennent chacune un, échangé via le serveur de signalisation.

## Analogie

Une fiche d'inscription remplie par chaque pair : elle dit ce qu'on sait faire, pas la conversation elle-même.

## En pratique

```text
v=0
m=audio 9 UDP/TLS/RTP/SAVPF 111
a=rtpmap:111 opus/48000/2
```

## Pièges courants

- Croire que le SDP transporte la voix : il ne décrit la session, les médias passent ensuite par RTP.
- Modifier le SDP à la main sans comprendre les lignes `m=` : une erreur casse toute la négociation.

## À retenir

- Le SDP est un texte de lignes `clé=valeur` décrivant une session WebRTC.
- Offre et réponse échangent chacune un SDP, via la signalisation.
