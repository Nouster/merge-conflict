---
mot: TRUSTED
titre: TRUSTED
niveau: 2
voir_aussi: [PSQL, PROCEDURE]
docs:
  - titre: Documentation PostgreSQL – langages procéduraux
    url: https://www.postgresql.org/docs/current/xplang.html
defis:
  - affirmation: "Tous les langages procéduraux de PostgreSQL sont de confiance."
    reponse: faux
    explication: "PL/Python, par exemple, n'est pas un langage de confiance."
    phrase: "Croire que tous les langages PostgreSQL sont de confiance : PL/Python ne l'est pas."
  - affirmation: "Un langage marqué de confiance peut être employé par tout utilisateur."
    reponse: vrai
    explication: "Il ne donne pas accès au système de fichiers ni au réseau du serveur."
    phrase: "Un langage marqué de confiance peut être employé par tout utilisateur."
---

## Définition

**Un langage de confiance** (*trusted*) est un langage procédural de PostgreSQL que n'importe quel utilisateur peut employer sans compromettre le serveur, comme PL/pgSQL. Les langages non fiables, comme PL/Python, demandent des droits de superutilisateur.

## Analogie

Une clé de bureau et une clé de coffre : la première se prête à tout le monde, la seconde seulement à l'administrateur.

## En pratique

```text
-- PostgreSQL : PL/pgSQL est un langage de confiance
SELECT lanname, lanpltrusted FROM pg_language WHERE lanname = 'plpgsql';
-- résultat : plpgsql | t
```

## Pièges courants

- Croire que tous les langages PostgreSQL sont de confiance : PL/Python ne l'est pas.
- Supposer que SQLite ou MySQL ont cette notion : elle est propre à PostgreSQL.

## À retenir

- Un langage marqué de confiance peut être employé par tout utilisateur.
- La colonne `lanpltrusted` du catalogue `pg_language` indique ce statut.
- Un langage non fiable reste réservé à l'administrateur.
