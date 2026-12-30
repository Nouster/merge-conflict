---
mot: MIGRATION
titre: "Migration (Flyway)"
niveau: 3
voir_aussi: ["RESOURCE", "PROBES"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Flyway n'applique chaque script versionné qu'une fois."
    reponse: vrai
    explication: "Il mémorise les versions déjà jouées."
    phrase: "Un script appliqué ne doit plus changer"
  - affirmation: "Flyway rejoue tous les scripts à chaque démarrage."
    reponse: faux
    explication: "Il ignore les versions déjà appliquées."
    phrase: "Modifier un script déjà appliqué : l'outil refuse, il faut en ajouter un nouveau."
---

## Définition

Script de **changement de schéma** versionné, joué une seule fois dans l'ordre de son numéro. Flyway lit ces scripts dans `db/migration` au démarrage.

## Analogie

Les étapes d'une recette écrites dans l'ordre et cochées une fois faites.

## En pratique

```text
-- V2__ajout_email.sql : le numéro de version fixe l'ordre
ALTER TABLE client ADD COLUMN email VARCHAR(255);
```

## Pièges courants

- Modifier un script déjà appliqué : l'outil refuse, il faut en ajouter un nouveau.
- Croire que tout est rejoué : seuls les scripts nouveaux s'exécutent.

## À retenir

- Un script appliqué ne doit plus changer
- Le numéro de version fixe l'ordre
