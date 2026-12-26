---
mot: ORACLE
titre: ORACLE
niveau: 1
voir_aussi: [MYSQL, POSTGRES, DATABASE]
docs:
  - titre: Documentation Oracle Database
    url: https://docs.oracle.com/en/database/
defis:
  - affirmation: "Oracle est une base libre et gratuite."
    reponse: faux
    explication: "Oracle Database est un produit commercial, sous licence."
    phrase: "Oracle Database est un produit commercial, sous licence."
  - affirmation: "PL/SQL est le langage procédural d'Oracle."
    reponse: vrai
    explication: "Il ajoute des blocs, des boucles et des variables au SQL."
    phrase: "PL/SQL est le langage procédural d'Oracle."
---

## Définition

**Oracle Database** est une base commerciale d'un grand éditeur, très répandue dans les grandes entreprises. Elle est célèbre pour **PL/SQL**, son extension procédurale du SQL.

## Analogie

Une grande machine industrielle sous contrat de maintenance : performante, mais qui demande une licence et des spécialistes.

## En pratique

```text
BEGIN
  UPDATE compte SET solde = solde - 10 WHERE id = 1;
  COMMIT;
END;
```

## Pièges courants

- Utiliser `LIMIT` : Oracle ne le connaît pas et écrit `FETCH FIRST n ROWS ONLY` (ou `ROWNUM` sur les anciennes versions).
- Oublier la licence : elle a un coût à prévoir.

## À retenir

- Oracle Database est un produit commercial, sous licence.
- PL/SQL est le langage procédural d'Oracle.
- Oracle n'utilise pas LIMIT mais FETCH FIRST n ROWS ONLY.
