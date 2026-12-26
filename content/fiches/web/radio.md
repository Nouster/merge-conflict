---
mot: RADIO
titre: Bouton radio
niveau: 1
voir_aussi: [LOGIN, REASON]
docs:
  - titre: MDN – input type radio
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio
defis:
  - affirmation: "Un groupe de radios partage le même name."
    reponse: vrai
    explication: "C'est ce name commun qui rend les boutons exclusifs entre eux."
    phrase: "Un groupe de radios partage le même name."
  - affirmation: "Des boutons radio peuvent avoir chacun un name différent et rester exclusifs."
    reponse: faux
    explication: "Sans name commun, ils ne forment plus un groupe : plusieurs peuvent être cochés."
    phrase: "Donner un name différent à chaque bouton : ils ne forment plus un groupe exclusif."
---

## Définition

Un bouton **radio** permet de choisir **une seule option** dans un groupe : cocher l'une décoche automatiquement les autres. Les boutons d'un même groupe partagent le même attribut `name`.

## Analogie

Les boutons d'un ascenseur : un seul étage à la fois.

## En pratique

```html
<input type="radio" name="taille" value="S"> S
<input type="radio" name="taille" value="M"> M
```

## Pièges courants

- Donner un name différent à chaque bouton : ils ne forment plus un groupe exclusif.
- Utiliser des cases à cocher pour un choix unique : elles permettent d'en cocher plusieurs.

## À retenir

- Un groupe de radios partage le même name.
- Une seule option du groupe peut être cochée.
