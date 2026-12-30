---
mot: NEW
titre: NEW (ligne en cours d'écriture)
niveau: 3
voir_aussi: [TRIGGER, PLPGSQL, ROUTINE]
docs:
  - titre: Documentation PostgreSQL – Triggers en PL/pgSQL
    url: https://www.postgresql.org/docs/current/plpgsql-trigger.html
defis:
  - affirmation: "Dans un trigger DELETE, NEW contient la ligne supprimée."
    reponse: faux
    explication: "NEW n'est pas défini pour un DELETE : seul OLD l'est."
    phrase: "Dans un trigger `DELETE`, `NEW` n'existe pas : seul `OLD` est défini."
  - affirmation: "Un trigger BEFORE qui renvoie NULL annule l'écriture."
    reponse: vrai
    explication: "La ligne n'est alors pas écrite, sans message d'erreur."
    phrase: "Un trigger `BEFORE` qui renvoie NULL annule silencieusement l'écriture : oublier `RETURN NEW` fait perdre les données."
---

## Définition

Dans un trigger, **`NEW`** désigne la ligne telle qu'elle va être écrite par un `INSERT` ou un `UPDATE`, et `OLD` la ligne avant modification. Le trigger peut la lire ou la corriger avant l'écriture.

## Analogie

Une douanière qui vérifie le colis avant qu'il entre dans l'entrepôt : elle voit ce qui arrive, peut le corriger ou le refuser.

## En pratique

```text
-- PostgreSQL : refuser un prix négatif avant l'écriture
CREATE FUNCTION verif_prix() RETURNS trigger
  LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.prix < 0 THEN
    RAISE EXCEPTION 'prix négatif';
  END IF;
  RETURN NEW;
END $$;
```

## Pièges courants

- Dans un trigger `DELETE`, `NEW` n'existe pas : seul `OLD` est défini.
- Un trigger `BEFORE` qui renvoie NULL annule silencieusement l'écriture : oublier `RETURN NEW` fait perdre les données.

## À retenir

- `NEW` : la ligne qui va être écrite ; `OLD` : la ligne avant modification.
- Un trigger `BEFORE` renvoie `NEW` pour laisser passer l'écriture.
- SQL Server n'utilise pas `NEW` : il lit les tables `inserted` et `deleted`.
