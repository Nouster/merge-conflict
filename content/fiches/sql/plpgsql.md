---
mot: PLPGSQL
titre: PL/pgSQL
niveau: 3
voir_aussi: [PROCEDURE, TRIGGER]
docs:
  - titre: Documentation PostgreSQL – PL/pgSQL
    url: https://www.postgresql.org/docs/current/plpgsql.html
defis:
  - affirmation: "Le code PL/pgSQL tourne tel quel sur SQLite ou MySQL."
    reponse: faux
    explication: "PL/pgSQL est propre à PostgreSQL ; chaque SGBD a son propre langage procédural."
    phrase: "Croire que le code PL/pgSQL tourne tel quel sur SQLite ou MySQL."
  - affirmation: "PL/pgSQL sert à écrire des fonctions et des triggers dans PostgreSQL."
    reponse: vrai
    explication: "Il ajoute variables, boucles, conditions et exceptions au SQL."
    phrase: "Sert aux fonctions, procédures et triggers."
---

## Définition

**PL/pgSQL** est le langage procédural de PostgreSQL : variables, boucles, conditions et exceptions, exécutées dans la base. Il sert aux fonctions, procédures et triggers. Le corps est déclaré avec `LANGUAGE plpgsql`.

## Analogie

Une recette affichée au-dessus du plan de travail : les étapes restent dans la cuisine, on n'a pas à les dicter depuis le salon. Limite : une logique partagée par plusieurs applications reste plus sûre dans le code applicatif.

## En pratique

```text
CREATE FUNCTION double(n integer) RETURNS integer AS $$
BEGIN
  RETURN n * 2;
END;
$$ LANGUAGE plpgsql;
```

## Pièges courants

- Croire que le code PL/pgSQL tourne tel quel sur SQLite ou MySQL.
- Oublier `LANGUAGE plpgsql` : PostgreSQL ne sait pas quel langage exécuter.
- Mettre toute la logique métier dans la base : le code devient difficile à tester et à versionner.

## À retenir

- `LANGUAGE plpgsql` déclare le langage du corps.
- Variables, boucles, conditions, exceptions.
- Sert aux fonctions, procédures et triggers.
