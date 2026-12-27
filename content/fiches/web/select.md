---
mot: SELECT
titre: Liste déroulante
niveau: 1
voir_aussi: [OPTION, INPUT]
docs:
  - titre: MDN – Élément select
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select
defis:
  - affirmation: "Un select sans attribut multiple ne permet de choisir qu'une seule option à la fois."
    reponse: vrai
    explication: "Par défaut, la liste ne retient qu'une valeur ; multiple autorise plusieurs choix."
    phrase: "Croire qu'un select accepte plusieurs choix par défaut : seul l'attribut multiple l'autorise."
  - affirmation: "Un select accepte du texte libre tapé par l'utilisateur, comme un champ de saisie."
    reponse: faux
    explication: "Le select n'offre que les options listées ; la saisie libre relève de input ou datalist."
    phrase: "Confondre select et input : la liste ne propose que ses options, la saisie libre passe par input."
---

## Définition

L'élément **select** affiche une **liste déroulante** qui propose des options à choisir. Sans l'attribut multiple, il ne retient qu'**une seule** valeur à la fois.

## Analogie

Un menu de restaurant : on choisit parmi les plats proposés, on ne peut pas inventer le sien.

## En pratique

```html
<select name="taille">
  <option value="S">Petit</option>
  <option value="M">Moyen</option>
</select>
```

## Pièges courants

- Croire qu'un select accepte plusieurs choix par défaut : seul l'attribut multiple l'autorise.
- Confondre select et input : la liste ne propose que ses options, la saisie libre passe par input.

## À retenir

- select = liste déroulante de choix prédéfinis.
- Chaque choix est une balise option.
