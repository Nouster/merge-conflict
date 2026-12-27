---
mot: BLAMELESS
titre: "Sans reproche"
niveau: 3
voir_aussi: [FATIGUE, ACK, PAGER]
docs:
  - titre: "Google SRE – Sans reproche"
    url: https://sre.google/sre-book/postmortem-culture/
defis:
  - affirmation: "Une revue sans reproche cherche des causes dans le système."
    reponse: vrai
    explication: "Chacun peut raconter sans crainte."
    phrase: "Causes, pas coupables."
  - affirmation: "Une revue sans reproche ne décide aucune action."
    reponse: faux
    explication: "Chercher un fautif fait taire les témoins."
    phrase: "Sans reproche ne veut pas dire sans responsabilité : des actions sont décidées."
---

## Définition

Une analyse **blameless** cherche les causes dans le système, pas un coupable. Chacun peut raconter sans crainte.

## Analogie

L'enquête d'un accident d'avion.

## En pratique

```text
fait : la migration a tourné sans sauvegarde ; action : la rendre obligatoire
```

## Pièges courants

- Sans reproche ne veut pas dire sans responsabilité : des actions sont décidées.
- Chercher un fautif fait taire les témoins.

## À retenir

- Causes, pas coupables.
- Des actions à la fin.
