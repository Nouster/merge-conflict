---
mot: TOLERANT
titre: Lecture tolérante
niveau: 2
voir_aussi: [FORMAT, ENUM]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Graceful_degradation
defis:
  - reponse: vrai
    affirmation: "Un lecteur tolérant ignore les champs inconnus au lieu de planter."
    explication: "Il reste compatible avec les évolutions."
    phrase: "Un lecteur tolérant ignore les champs inconnus au lieu de planter."
  - reponse: faux
    affirmation: "Un lecteur tolérant doit planter dès qu'il reçoit un champ inconnu."
    explication: "Ignorer silencieusement une erreur reste un bug ; tolérant ne veut pas dire laxiste."
    phrase: "Ignorer silencieusement une erreur reste un bug ; tolérant ne veut pas dire laxiste."
---

## Définition

Un lecteur **tolérant** ignore les champs qu'il ne connaît pas au lieu d'échouer. C'est le principe de robustesse : strict à l'émission, souple à la réception.

## Analogie

C'est un convive qui laisse de côté un ingrédient inconnu au lieu de refuser tout le plat.

## En pratique

```json
{
  "nom": "Clavier",
  "couleur_inconnue": "bleu"
}
```

## Pièges courants

- Ignorer silencieusement une erreur reste un bug ; tolérant ne veut pas dire laxiste.
- Un champ ignoré ne doit pas être utilisé comme s'il avait été validé.

## À retenir

- Un lecteur tolérant ignore les champs inconnus au lieu de planter.
- Le principe de robustesse est : strict à l'émission, souple à la réception.
