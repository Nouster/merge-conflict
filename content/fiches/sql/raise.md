---
mot: RAISE
titre: RAISE
niveau: 3
voir_aussi: ["PROCEDURE", "RAISERROR", "ROLLBACK"]
docs:
  - titre: "Documentation PostgreSQL – Erreurs et messages PL/pgSQL"
    url: https://www.postgresql.org/docs/current/plpgsql-errors-and-messages.html
defis:
  - affirmation: "`RAISE NOTICE` interrompt l'exécution de la fonction."
    reponse: faux
    explication: "`RAISE NOTICE` n'arrête rien : c'est un message d'information."
    phrase: "`RAISE NOTICE` n'arrête rien : c'est juste un message."
  - affirmation: "`RAISE EXCEPTION` interrompt la fonction en renvoyant une erreur."
    reponse: vrai
    explication: "L'erreur remonte à l'appelant, qui peut annuler la transaction."
    phrase: "`RAISE EXCEPTION` interrompt la fonction en renvoyant une erreur."
---

## Définition

Dans PL/pgSQL, **`RAISE EXCEPTION`** **interrompt la fonction en renvoyant une erreur**. `RAISE NOTICE` n'arrête rien : c'est juste un message.

## Analogie

Un contrôleur qui bloque le passage : il ne se contente pas de signaler, il arrête la file.

## En pratique

```text
CREATE FUNCTION retirer(montant NUMERIC) RETURNS VOID AS $$
BEGIN
  IF montant > 100 THEN
    RAISE EXCEPTION 'Solde insuffisant';
  END IF;
END;
$$ LANGUAGE plpgsql;
```

## Pièges courants

- Croire que `RAISE NOTICE` bloque le traitement : il ne fait qu'afficher un message.
- Chercher `RAISE` dans une requête SQL simple : il n'existe que dans PL/pgSQL (fonctions, procédures).

## À retenir

- `RAISE EXCEPTION` interrompt la fonction en renvoyant une erreur.
- `RAISE EXCEPTION` = erreur qui interrompt.
- `RAISE NOTICE` = message seulement.
- Propre à PL/pgSQL (PostgreSQL) ; SQL Server a `RAISERROR`.
