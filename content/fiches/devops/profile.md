---
mot: PROFILE
titre: "Profil"
niveau: 3
voir_aussi: [LOGS, STATEFUL, ENDPOINT]
docs:
  - titre: "Docker Docs – Profil"
    url: https://docs.docker.com/compose/how-tos/startup-order/
defis:
  - affirmation: "Un profil active des services à la demande."
    reponse: vrai
    explication: "Un **profil** active un ensemble de réglages ou de services selon le contexte."
    phrase: "Activé à la demande."
  - affirmation: "Un service sans profil ne démarre jamais."
    reponse: faux
    explication: "Trop de profils rendent le comportement imprévisible."
    phrase: "Un service sans profil démarre toujours."
---

## Définition

Un **profil** active un ensemble de réglages ou de services selon le contexte.

## Analogie

Le mode « avion » d'un téléphone.

## En pratique

```yaml
services:
  adminer:
    image: adminer
    profiles: [debug]
```

## Pièges courants

- Un service sans profil démarre toujours.
- Trop de profils rendent le comportement imprévisible.

## À retenir

- Activé à la demande.
- Par contexte.
