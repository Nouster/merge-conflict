---
mot: RAISERROR
titre: RAISERROR
niveau: 3
voir_aussi: [RAISE, ERROR]
docs:
  - titre: SQL Server – RAISERROR
    url: https://learn.microsoft.com/en-us/sql/t-sql/language-elements/raiserror-transact-sql
defis:
  - affirmation: "`RAISERROR` lève une erreur avec une gravité et un état dans SQL Server."
    reponse: vrai
    explication: "La gravité et l'état accompagnent le message, en T-SQL."
    phrase: "Syntaxe propre à SQL Server : PostgreSQL utilise RAISE."
  - affirmation: "`RAISERROR` existe en PostgreSQL avec la même syntaxe."
    reponse: faux
    explication: "PostgreSQL utilise RAISE, avec une syntaxe différente."
    phrase: "Syntaxe propre à SQL Server : PostgreSQL utilise RAISE."
---

## Définition

**`RAISERROR`** (T-SQL) lève une erreur avec un message, une gravité et un état, que l'application ou un bloc `TRY…CATCH` reçoit. Les versions récentes recommandent `THROW` pour les nouveaux développements.

## Analogie

Un voyant rouge sur le tableau de bord, avec un numéro de code : il ne coupe pas le moteur tout seul, c'est au conducteur de réagir.

## En pratique

```text
-- SQL Server
RAISERROR('Stock vide', 16, 1);
-- message, gravité 16, état 1
```

## Pièges courants

- Ne pas oublier la gravité et l'état : `RAISERROR` les exige.
- Syntaxe propre à SQL Server : PostgreSQL utilise RAISE.

## À retenir

- `RAISERROR(message, gravité, état)` en T-SQL.
- La gravité 16 est une erreur que l'appelant peut intercepter.
- Pour du nouveau code, préférer `THROW`.
