---
mot: ANYCAST
titre: "Adresse partagée"
niveau: 3
voir_aussi: [EDGE, CDN]
docs:
  - titre: "MDN – Glossaire : DNS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "L'anycast est choisi par le client parmi plusieurs adresses."
    reponse: faux
    explication: "C'est le réseau, par BGP, qui choisit le site le plus proche."
    phrase: "Croire que l'anycast est un équilibrage par le client : c'est le réseau qui choisit."
  - affirmation: "BGP envoie chaque paquet vers le plus proche."
    reponse: vrai
    explication: "Le même préfixe est annoncé depuis plusieurs sites."
    phrase: "BGP envoie chaque paquet vers le plus proche."
---

## Définition

L'**anycast** annonce une même adresse IP depuis plusieurs lieux. Le réseau, par BGP, envoie chaque paquet vers le point le plus proche, sans que le client ait à choisir.

## Analogie

Un même numéro de téléphone sonne dans l'agence la plus proche de l'appelant.

## En pratique

```text
203.0.113.0/24 annoncé depuis Paris, Tokyo et New York
Le paquet vers 203.0.113.10 arrive au site le plus proche
```

## Pièges courants

- Croire que l'anycast est un équilibrage par le client : c'est le réseau qui choisit.
- Confondre anycast et unicast : l'unicast n'a qu'une seule destination.

## À retenir

- Une même IP peut répondre depuis plusieurs lieux.
- BGP envoie chaque paquet vers le plus proche.
