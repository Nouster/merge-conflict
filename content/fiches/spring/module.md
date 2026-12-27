---
mot: MODULE
titre: "Module Maven / Gradle"
niveau: 2
voir_aussi: ["REALM", "UNIT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un module Maven a son propre pom.xml."
    reponse: vrai
    explication: "Chaque sous-projet déclare ses dépendances et son build."
    phrase: "Le pom parent liste ses sous-projets."
  - affirmation: "Un module Maven partage forcément le même pom.xml."
    reponse: faux
    explication: "Chacun a le sien, souvent hérité du parent."
    phrase: "Un sous-projet n'a pas forcément son propre serveur."
---

## Définition

Sous-projet qui a son propre build et ses dépendances, déclaré dans le projet **parent** pour découper une application.

## Analogie

Comme une pièce d'une maison qui a sa propre porte et ses propres installations.

## En pratique

```xml
<project>
  <modules>
    <module>catalogue-api</module> <!-- sous-projet du parent -->
  </modules>
</project>
```

## Pièges courants

- Un sous-projet n'a pas forcément son propre serveur.
- Le parent doit déclarer chaque sous-projet pour qu'il soit construit.

## À retenir

- Le pom parent liste ses sous-projets.
- Chaque sous-projet a son propre pom.xml.
