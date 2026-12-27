---
mot: CASCADE
titre: Cascade
niveau: 1
voir_aussi: [CLASS, SELECTOR]
docs:
  - titre: MDN – Gérer les conflits de styles
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts
defis:
  - affirmation: "Pour une même propriété, la règle la plus spécifique l'emporte même si elle est écrite plus haut."
    reponse: vrai
    explication: "La spécificité est comparée avant l'ordre d'apparition des règles."
    phrase: "Croire que la règle écrite en dernier gagne toujours : la spécificité passe avant l'ordre."
  - affirmation: "Ajouter !important partout est la meilleure façon de gérer les conflits CSS."
    reponse: faux
    explication: "Cela contourne la cascade et rend le style difficile à maintenir."
    phrase: "Multiplier les !important : ça court-circuite la cascade et rend le CSS difficile à maintenir."
---

## Définition

La **cascade** est l'ordre qui décide quelle règle CSS s'applique lorsque plusieurs visent le même élément. Elle compare l'**origine** des règles, puis la **spécificité** du sélecteur, puis leur ordre d'apparition.

## Analogie

Comme un arbitre qui, face à deux consignes contradictoires, suit la plus précise plutôt que la dernière lue.

## En pratique

```text
p { color: blue; }
p.alerte { color: red; }
# Résultat : le paragraphe avec la classe alerte est rouge
```

## Pièges courants

- Croire que la règle écrite en dernier gagne toujours : la spécificité passe avant l'ordre.
- Multiplier les !important : ça court-circuite la cascade et rend le CSS difficile à maintenir.

## À retenir

- Plusieurs règles ciblent un élément : la cascade tranche.
- Ordre de comparaison : origine, spécificité, puis ordre d'apparition.
