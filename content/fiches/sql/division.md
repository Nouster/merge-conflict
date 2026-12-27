---
mot: DIVISION
titre: DIVISION
niveau: 2
voir_aussi: [SELECTION, JOIN, AGGREGATE]
docs:
  - titre: Documentation SQLite – SELECT, GROUP BY et HAVING
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "« SQL possède un opérateur `DIVISION` natif. »"
    reponse: faux
    explication: "SQL n'a pas d'opérateur de division : on la reconstruit avec GROUP BY et HAVING."
    phrase: "SQL n'a pas d'opérateur de division : on la reconstruit avec `GROUP BY` et `HAVING`."
  - affirmation: "« La division trouve les lignes liées à toutes les valeurs d'une liste. »"
    reponse: vrai
    explication: "C'est sa définition : la question est « pour tous »."
    phrase: "La division trouve les lignes liées à toutes les valeurs d'une liste."
---

## Définition

La **division relationnelle** trouve les entités liées à **toutes** les valeurs d'une liste de référence : par exemple, les étudiants inscrits à **tous** les cours requis. Elle répond à la question « pour tous ».

## Analogie

Le diplôme d'un parcours : il faut avoir validé toutes les étapes, pas seulement une.

## En pratique

```sql
CREATE TABLE inscription (etudiant TEXT, cours TEXT);
INSERT INTO inscription VALUES ('Ana', 'SQL'), ('Ana', 'Web'), ('Ben', 'SQL');
CREATE TABLE cours_requis (cours TEXT);
INSERT INTO cours_requis VALUES ('SQL'), ('Web');
SELECT i.etudiant FROM inscription i
GROUP BY i.etudiant
HAVING COUNT(DISTINCT i.cours) = (SELECT COUNT(*) FROM cours_requis);  -- Ana
```

## Pièges courants

- SQL n'a pas d'opérateur de division : on la reconstruit avec `GROUP BY` et `HAVING`.
- Oublier `DISTINCT` : une inscription en double fausse le compte.

## À retenir

- La division trouve les lignes liées à toutes les valeurs d'une liste.
- Modèle : `GROUP BY` + `HAVING COUNT(DISTINCT ...) = (nombre de valeurs requises)`.
- Une jointure demande « une des valeurs » ; la division demande « toutes ».
