---
mot: SELECT
titre: "SELECT"
niveau: 1
voir_aussi: ["ROW", "LIMIT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "SELECT ne modifie jamais les données."
    reponse: vrai
    explication: "C'est une instruction de lecture."
    phrase: "Lecture seule"
  - affirmation: "INSERT se fait avec SELECT."
    reponse: faux
    explication: "INSERT ajoute des lignes ; SELECT les lit."
    phrase: "Écrire `SELECT *` partout : on lit des colonnes inutiles."
---

## Définition

**SELECT** lit des données dans une ou plusieurs tables, sans les modifier.

## Analogie

Comme consulter un catalogue sans rien acheter ni ranger.

## En pratique

```text
-- lit les noms des clients majeurs
SELECT nom FROM client WHERE age >= 18;
```

## Pièges courants

- Écrire `SELECT *` partout : on lit des colonnes inutiles.
- Oublier `WHERE` : toute la table est renvoyée.

## À retenir

- Lecture seule
- Filtré par WHERE
