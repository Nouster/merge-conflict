---
mot: SEED
titre: "Données initiales (seed)"
niveau: 1
voir_aussi: ["GENERATED", "CLEAN"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Un fichier data.sql peut contenir des données de départ."
    reponse: vrai
    explication: "Spring Boot l'exécute au démarrage."
    phrase: "Données de départ, pas structure"
  - affirmation: "Un seed crée la structure des tables."
    reponse: faux
    explication: "Cela relève du schéma, pas des données."
    phrase: "Le confondre avec une migration : le seed ajoute des données, pas des tables."
---

## Définition

Des **données initiales** insérées au démarrage pour que l'application ait quelque chose à afficher.

## Analogie

Comme les premiers ingrédients posés sur le plan de travail avant de cuisiner.

## En pratique

```text
-- données de départ exécutées au lancement
INSERT INTO role (nom) VALUES ('ADMIN');
```

## Pièges courants

- Le confondre avec une migration : le seed ajoute des données, pas des tables.
- Le rejouer à chaque démarrage : les lignes sont créées en double.

## À retenir

- Données de départ, pas structure
- Souvent dans data.sql
