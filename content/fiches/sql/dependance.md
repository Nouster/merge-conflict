---
mot: DEPENDANCE
titre: Dépendance fonctionnelle
niveau: 2
voir_aussi: [ANOMALIE, MODELISATION, CLE]
docs:
  - titre: Wikipédia – Dépendance fonctionnelle
    url: https://fr.wikipedia.org/wiki/D%C3%A9pendance_fonctionnelle
defis:
  - affirmation: "« Code postal → ville » veut dire que la ville détermine le code postal."
    reponse: faux
    explication: "C'est le code postal qui détermine la ville."
    phrase: "A → B : connaître A suffit pour connaître B."
  - affirmation: "Si une colonne dépend d'une autre colonne que la clé, elle mérite sa propre table."
    reponse: vrai
    explication: "Sinon elle se répète."
    phrase: "Si une colonne dépend d'une autre colonne que la clé, elle mérite sa propre table."
---

## Définition

Il y a **dépendance fonctionnelle** A → B quand **connaître A suffit pour connaître B** : le code postal détermine la ville, l'ISBN détermine le titre. C'est l'outil de base de la normalisation.

## Analogie

Le numéro de chambre d'un hôtel suffit pour connaître l'étage.

## En pratique

```sql
-- isbn → titre : le titre ne dépend que de l'ISBN, il va dans sa propre table
CREATE TABLE livre (isbn TEXT PRIMARY KEY, titre TEXT);
CREATE TABLE exemplaire (id INTEGER PRIMARY KEY, isbn TEXT REFERENCES livre(isbn));
```

## Pièges courants

- La lire à l'envers : A → B veut dire « A détermine B ».
- Garder dans une table une colonne qui dépend d'une autre colonne que la clé.

## À retenir

- A → B : connaître A suffit pour connaître B.
- Si une colonne dépend d'une autre colonne que la clé, elle mérite sa propre table.
