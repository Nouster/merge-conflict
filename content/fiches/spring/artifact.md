---
mot: ARTIFACT
titre: "Artefact Maven"
niveau: 1
voir_aussi: ["JACKSON", "WIRING"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Dans Maven, un artefact est identifié par son groupe, son nom et sa version."
    reponse: vrai
    explication: "Ces trois coordonnées le désignent sans ambiguïté."
    phrase: "Un artefact est un livrable"
  - affirmation: "Un artefact Maven n'a pas de version."
    reponse: faux
    explication: "La version fait partie de ses coordonnées."
    phrase: "Un artefact est un bug"
---

## Définition

Livrable **publié** par un projet Maven, identifié par groupe, nom et version.

## Analogie

Comme une référence de produit : elle indique le fabricant, le modèle et la version.

## En pratique

```xml
<dependency>
  <artifactId>demo</artifactId> <!-- nom du livrable -->
</dependency>
```

## Pièges courants

- Un artefact est un bug
- Un artefact ne peut pas être téléchargé

## À retenir

- Un artefact est un livrable
- Il porte des coordonnées
