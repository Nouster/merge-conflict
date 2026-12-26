---
mot: CANDIDATE
titre: "CANDIDATE : adresse ICE proposée"
niveau: 3
voir_aussi: [SDP, ANSWER]
docs:
  - titre: "MDN – Glossaire : ICE"
    url: https://developer.mozilla.org/en-US/docs/Glossary/ICE
defis:
  - affirmation: "Un candidat ICE est une adresse IP et un port qu'un pair peut tenter."
    reponse: vrai
    explication: "Le candidat décrit une route possible ; ICE les teste pour choisir la bonne."
    phrase: "Un candidat est une adresse IP et un port que le pair peut tenter."
  - affirmation: "Une seule adresse suffit toujours pour établir une connexion WebRTC."
    reponse: faux
    explication: "Derrière un NAT, il faut plusieurs candidats, dont un relais si rien d'autre ne passe."
    phrase: "Croire qu'une seule adresse suffit : derrière un NAT, le candidat « host » ne marche pas depuis l'extérieur."
---

## Définition

Un **candidat** ICE est une adresse (IP et port) qu'un pair propose pour joindre l'autre en WebRTC. Un candidat est une adresse IP et un port que le pair peut tenter ; les pairs échangent les candidats jusqu'à trouver une route qui marche.

## Analogie

Plusieurs numéros de téléphone donnés à quelqu'un : on essaie le fixe, puis le portable, jusqu'à ce qu'un réponde.

## En pratique

```text
a=candidate:1 1 udp 2122260223 192.168.1.20 54321 typ host
a=candidate:2 1 udp 1686052607 203.0.113.7 54321 typ srflx
```

## Pièges courants

- Croire qu'une seule adresse suffit : derrière un NAT, le candidat « host » ne marche pas depuis l'extérieur.
- Ignorer les candidats `relay` : sans eux, un NAT strict bloque toute liaison directe.

## À retenir

- Un candidat est une adresse IP et un port que le pair peut tenter.
- ICE essaie les candidats et garde le premier chemin qui fonctionne.
