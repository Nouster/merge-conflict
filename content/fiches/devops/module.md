---
mot: MODULE
titre: "Module"
niveau: 1
voir_aussi: [GZIP, MVN, PIP]
docs:
  - titre: "Apache Maven – Module"
    url: https://maven.apache.org/guides/mini/guide-multiple-modules.html
defis:
  - affirmation: "Un module peut se construire et se tester à part."
    reponse: vrai
    explication: "Il se construit et se teste à part."
    phrase: "Partie autonome."
  - affirmation: "Des modules qui dépendent en cercle restent indépendants."
    reponse: faux
    explication: "Trop de petits modules compliquent le build."
    phrase: "Découper en modules ne suffit pas : des dépendances en cercle annulent le gain."
---

## Définition

Un **module** est une partie d'un projet avec sa propre frontière. Il se construit et se teste à part.

## Analogie

Une brique qui s'emboîte avec les autres.

## En pratique

```xml
<modules>
  <module>api</module>
</modules>
```

## Pièges courants

- Découper en modules ne suffit pas : des dépendances en cercle annulent le gain.
- Trop de petits modules compliquent le build.

## À retenir

- Partie autonome.
- Listé par le projet parent.
