---
mot: READ
titre: READ
niveau: 1
voir_aussi: ["SELECT", "ISOLATION", "TRANSACTION"]
docs:
  - titre: "Documentation PostgreSQL – SET TRANSACTION"
    url: https://www.postgresql.org/docs/current/sql-set-transaction.html
defis:
  - affirmation: "Lire, c’est consulter des données sans les modifier."
    reponse: vrai
    explication: "Un SELECT lit sans rien changer."
    phrase: "Lire = ne rien modifier."
  - affirmation: "Une transaction en `READ ONLY` ne peut plus lire les données."
    reponse: faux
    explication: "Elle peut lire, mais refuse toute modification."
    phrase: "Croire que `SELECT` ne pose jamais de verrou : `SELECT ... FOR UPDATE` verrouille les lignes."
---

## Définition

**Lire** (en anglais *read*) signifie consulter des données sans les changer. Une transaction peut être déclarée en lecture seule : elle lit, mais toute modification est refusée.

## Analogie

Consulter un registre sur place sans y écrire : on lit la page, on ne corrige rien.

## En pratique

```text
BEGIN READ ONLY;
SELECT nom FROM client;
COMMIT;
```

## Pièges courants

- Croire que `SELECT` ne pose jamais de verrou : `SELECT ... FOR UPDATE` verrouille les lignes.
- Confondre `READ COMMITTED`, un niveau d’isolation, avec une lecture seule.

## À retenir

- Lire = ne rien modifier.
- `READ ONLY` interdit les modifications.
- `FOR UPDATE` verrouille.
