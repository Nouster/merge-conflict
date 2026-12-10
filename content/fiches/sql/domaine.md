---
mot: DOMAINE
titre: Domaine
niveau: 2
voir_aussi: [CHECK, TYPE, PROPRIETE]
docs:
  - titre: Wikipédia – Modèle relationnel
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_relationnel
defis:
  - affirmation: "Le domaine d'une note se résume à son type `INTEGER`."
    reponse: faux
    explication: "Le type ne suffit pas : il faut aussi la règle « de 0 à 20 »."
    phrase: "Le domaine, c'est le type plus les règles."
  - affirmation: "`CHECK` sert à traduire un domaine dans la table."
    reponse: vrai
    explication: "Avec le type et `NOT NULL`."
    phrase: "`CHECK` sert à traduire un domaine dans la table."
---

## Définition

Le **domaine** d'une colonne est l'**ensemble des valeurs permises** : les entiers de 0 à 20 pour une note, les codes « S, M, L » pour une taille. En SQL, on le traduit par un **type** et des **contraintes**.

## Analogie

Les cases d'un QCM : on ne peut cocher qu'une des réponses proposées.

## En pratique

```sql
CREATE TABLE copie (
  eleve TEXT NOT NULL,
  note INTEGER NOT NULL CHECK (note BETWEEN 0 AND 20),
  taille TEXT CHECK (taille IN ('S', 'M', 'L'))
);
INSERT INTO copie VALUES ('Ada', 17, 'M');
```

## Pièges courants

- S'arrêter au type : un `INTEGER` accepte aussi 250.
- Laisser l'application seule garder le domaine : un script d'import le contourne.

## À retenir

- Le domaine, c'est le type plus les règles.
- `CHECK` sert à traduire un domaine dans la table.
