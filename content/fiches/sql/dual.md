---
mot: DUAL
titre: Table DUAL
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Table DUAL
  url: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Selecting-from-the-DUAL-Table.html
defis:
- affirmation: Sous Oracle, DUAL permet de calculer une expression sans vraie table.
  reponse: vrai
  explication: Elle contient une seule ligne.
  phrase: Elle contient une seule ligne.
- affirmation: DUAL existe dans tous les SGBD et contient autant de lignes qu'on veut.
  reponse: faux
  explication: PostgreSQL permet SELECT sans FROM.
  phrase: 'Croire qu''elle existe partout : PostgreSQL permet SELECT sans FROM.'
---

## Définition

Table Oracle d'**une seule ligne servant à évaluer une expression**. Elle satisfait la clause FROM, longtemps obligatoire.

## Analogie

Un formulaire vierge qu'on remplit juste pour obtenir un tampon.

## En pratique

```text
-- Oracle
SELECT SYSDATE FROM DUAL;   -- une ligne
SELECT 2 + 3 FROM DUAL;     -- calcul sans vraie table
```

## Pièges courants

- Croire qu'elle existe partout : PostgreSQL permet SELECT sans FROM.
- Y insérer des lignes : elle doit rester à une seule ligne.

## À retenir

- Elle contient une seule ligne.
- Oracle récent permet aussi de l'omettre.
