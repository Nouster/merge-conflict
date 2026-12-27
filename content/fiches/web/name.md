---
mot: NAME
titre: NAME
niveau: 1
voir_aussi: [KEY, VALUE]
docs:
  - titre: MDN – Élément input
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input
defis:
  - affirmation: "Sans name, un champ n'est pas envoyé avec le formulaire."
    reponse: vrai
    explication: "Le serveur ne reçoit que les champs qui portent un nom."
    phrase: "Sans name, un champ n'est pas envoyé avec le formulaire."
  - affirmation: "id et name ont exactement le même rôle dans un formulaire."
    reponse: faux
    explication: "id sert à cibler l'élément ; seul name compte pour l'envoi."
    phrase: "Confondre name et id : id identifie un élément de la page, name sert au nom envoyé avec le formulaire."
---

## Définition

Le **name** d'un champ de formulaire est la clé envoyée avec sa valeur au serveur : `<input name="ville">` envoie `ville=Lyon`.

## Analogie

L'étiquette d'un colis : sans elle, le facteur ne sait pas ce qu'il transporte.

## En pratique

```html
<input type="text" name="ville" value="Lyon">
<!-- le serveur reçoit ville=Lyon -->
```

## Pièges courants

- Oublier l'attribut name : le champ n'est pas envoyé au serveur.
- Confondre name et id : id identifie un élément de la page, name sert au nom envoyé avec le formulaire.

## À retenir

- Sans name, un champ n'est pas envoyé avec le formulaire.
- L'attribut id et l'attribut name ont des rôles différents.
