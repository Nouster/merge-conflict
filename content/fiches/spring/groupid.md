---
mot: GROUPID
titre: Group ID
niveau: 1
voir_aussi: [ARTEFACT, MAVEN, INITIALIZR]
docs:
  - titre: Apache Maven – Naming conventions
    url: https://maven.apache.org/guides/mini/guide-naming-conventions.html
defis:
  - affirmation: "Le groupId se compose d'un seul mot, sans point."
    reponse: faux
    explication: "Il suit la forme d'un nom de domaine inversé : `com.exemple`."
    phrase: "Écrire un groupId d'un seul mot : il en faut plusieurs, séparés par des points, pour éviter les doublons."
  - affirmation: "Le groupId sert souvent de nom de paquet Java de départ."
    reponse: vrai
    explication: "C'est une convention très répandue."
    phrase: "Il sert souvent de paquet Java racine."
---

## Définition

Le **groupId** identifie **l'organisation ou l'équipe** qui publie un projet Maven. Par convention, c'est un nom de domaine écrit à l'envers : `com.exemple`.

## Analogie

Le nom de famille sur une étiquette : il dit à qui appartient la boîte, pas ce qu'elle contient.

## En pratique

```xml
<groupId>com.exemple</groupId>   <!-- l'organisation -->
<artifactId>demo</artifactId>
```

## Pièges courants

- Écrire un groupId d'un seul mot : il en faut plusieurs, séparés par des points, pour éviter les doublons.
- Le confondre avec l'artefact : le groupId nomme l'équipe, pas le projet.

## À retenir

- Groupe = organisation, en domaine inversé.
- Il sert souvent de paquet Java racine.
