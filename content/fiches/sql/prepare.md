---
mot: PREPARE
titre: PREPARE
niveau: 2
voir_aussi: [PARAMETER, INJECTION, CURSEUR]
docs:
  - titre: Documentation PostgreSQL – PREPARE
    url: https://www.postgresql.org/docs/current/sql-prepare.html
defis:
  - affirmation: "`PREPARE` exécute la requête immédiatement, comme un simple `SELECT`."
    reponse: faux
    explication: "Il l'analyse et la prépare pour une exécution ultérieure."
    phrase: "Fait analyser une requête une fois pour l'exécuter ensuite avec des valeurs."
  - affirmation: "Une requête préparée accepte des valeurs différentes à chaque exécution."
    reponse: vrai
    explication: "C'est le principe des paramètres."
    phrase: "Les valeurs changent à chaque exécution."
---

## Définition

**`PREPARE`** fait analyser une requête une fois, pour l'exécuter ensuite avec `EXECUTE` et des valeurs différentes. La base gagne du temps, et les valeurs ne sont jamais collées dans le texte SQL.

## Analogie

C'est un modèle de lettre avec des blancs : on le rédige une fois, puis on remplit les blancs à chaque envoi. L'analogie ne dit pas que le modèle reste en mémoire pour toute la session, seulement pour la connexion.

## En pratique

```text
-- PostgreSQL
PREPARE liste_ville (TEXT) AS
  SELECT nom FROM client WHERE ville = $1;

EXECUTE liste_ville('Lyon');
EXECUTE liste_ville('Paris');
DEALLOCATE liste_ville;
```

## Pièges courants

- Croire que `PREPARE` exécute la requête tout de suite : il la prépare seulement.
- Oublier que la requête préparée vit dans la session : elle disparaît à la déconnexion.

## À retenir

- `PREPARE` = analyser une fois, exécuter souvent.
- Les valeurs changent à chaque exécution.
- Les paramètres protègent contre l'injection.
- Fait analyser une requête une fois pour l'exécuter ensuite avec des valeurs.
