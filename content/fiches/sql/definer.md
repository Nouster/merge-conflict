---
mot: DEFINER
titre: DEFINER (droits du définisseur)
niveau: 3
voir_aussi: [ROLE, GRANT, ROUTINE]
docs:
  - titre: Documentation PostgreSQL – CREATE FUNCTION
    url: https://www.postgresql.org/docs/current/sql-createfunction.html
defis:
  - affirmation: "Une fonction SECURITY DEFINER s'exécute toujours avec les droits de l'appelant."
    reponse: faux
    explication: "C'est SECURITY INVOKER qui donne ce comportement ; DEFINER utilise les droits du propriétaire."
    phrase: "Une fonction `SECURITY DEFINER` sans `search_path` fixé peut être détournée par un objet homonyme créé par l'appelant."
  - affirmation: "Sur MySQL, une routine dont le compte DEFINER a été supprimé ne peut plus être appelée."
    reponse: vrai
    explication: "Le compte désigné doit exister à chaque appel."
    phrase: "Sur MySQL, une routine dont le compte DEFINER a été supprimé ne peut plus être appelée."
---

## Définition

**`DEFINER`** désigne l'identité dont les droits s'appliquent quand une routine s'exécute. Dans PostgreSQL, `SECURITY DEFINER` fait exécuter une fonction avec les droits de son propriétaire, et non ceux de l'appelant.

## Analogie

Un badge temporaire : la porte s'ouvre avec les droits de celui qui a installé le système, et non de celui qui appuie sur le bouton. Il faut donc que ce badge reste étroit.

## En pratique

```text
-- PostgreSQL : la fonction s'exécute avec les droits de son propriétaire
CREATE FUNCTION solde_client(p_id INTEGER) RETURNS NUMERIC
  LANGUAGE sql SECURITY DEFINER
  SET search_path = public
  AS $$ SELECT solde FROM compte WHERE client_id = p_id $$;
-- MySQL : CREATE DEFINER = 'admin'@'%' PROCEDURE ...
```

## Pièges courants

- Une fonction `SECURITY DEFINER` sans `search_path` fixé peut être détournée par un objet homonyme créé par l'appelant.
- Sur MySQL, une routine dont le compte DEFINER a été supprimé ne peut plus être appelée.

## À retenir

- `SECURITY DEFINER` élève les droits le temps d'un appel : limiter la fonction au strict nécessaire.
- Fixer `search_path` dans toute fonction définie avec `SECURITY DEFINER`.
- Le DEFINER de MySQL et le SECURITY DEFINER de PostgreSQL ne se règlent pas de la même façon.
