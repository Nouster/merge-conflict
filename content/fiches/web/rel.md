---
mot: "REL"
titre: "Attribut rel"
niveau: 2
voir_aussi: [SELF, RELATION]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel
defis:
  - reponse: vrai
    affirmation: "La valeur stylesheet indique une feuille de style liée au document."
    explication: "Sur une balise a, rel est facultatif ; il est requis sur link."
    phrase: "La valeur stylesheet indique une feuille de style liée au document."
  - reponse: faux
    affirmation: "L'attribut rel est obligatoire sur toutes les balises a."
    explication: "Sur une balise a, rel est facultatif, il n'est pas requis."
    phrase: "Ne pas confondre rel et href : rel décrit le lien, href donne la cible."
---

## Définition

L'attribut HTML **rel** indique le type de lien entre le document courant et la ressource cible, sur une balise `<a>` ou `<link>`. Il accepte une liste de valeurs séparées par des espaces.

## Analogie

C'est l'étiquette d'un lien dans un annuaire : elle précise pourquoi on le suit, par exemple pour charger une feuille de style.

## En pratique

```html
<link rel="stylesheet" href="styles.css">
<link rel="canonical" href="https://example.com/articles/42">
```

## Pièges courants

- Ne pas confondre rel et href : rel décrit le lien, href donne la cible.
- La valeur canonical ne remplace pas une redirection, elle indique seulement la version préférée.

## À retenir

- L'attribut rel accepte plusieurs valeurs séparées par des espaces.
- La valeur stylesheet indique une feuille de style liée au document.
