---
mot: FLYWAY
titre: Flyway
niveau: 2
voir_aussi: [DATASOURCE, TABLE, PROFIL]
docs:
  - titre: Spring Boot – Database Initialization
    url: https://docs.spring.io/spring-boot/how-to/data-initialization.html
defis:
  - affirmation: "On peut modifier une migration Flyway déjà appliquée sans conséquence."
    reponse: faux
    explication: "Flyway détecte le changement (somme de contrôle) et refuse de démarrer."
    phrase: "Modifier un script déjà appliqué : l'outil refuse (la somme de contrôle diffère). Il faut en ajouter un nouveau."
  - affirmation: "Flyway applique dans l'ordre des scripts SQL numérotés."
    reponse: vrai
    explication: "`V1__…`, `V2__…`."
    phrase: "Des scripts versionnés, appliqués dans l'ordre."
---

## Définition

**Flyway** est un **outil de migration** de base : il applique dans l'ordre des scripts SQL numérotés (`V1__init.sql`, `V2__ajout.sql`) et note ce qui est déjà passé. Spring Boot l'active tout seul s'il le trouve.

## Analogie

Un carnet d'entretien d'une voiture : chaque intervention est datée et jamais réécrite.

## En pratique

```text
src/main/resources/db/migration/
  V1__creer_table_chat.sql
  V2__ajouter_colonne_age.sql
```

## Pièges courants

- Modifier un script déjà appliqué : l'outil refuse (la somme de contrôle diffère). Il faut en ajouter un nouveau.
- Laisser Hibernate créer les tables en production en plus de Flyway : les deux se contredisent.

## À retenir

- Des scripts versionnés, appliqués dans l'ordre.
- On ne modifie jamais une migration passée.
