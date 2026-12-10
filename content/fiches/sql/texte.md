---
mot: TEXTE
titre: Texte
niveau: 1
voir_aussi: [TYPE, VARCHAR, APOSTROPHE]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "Un numéro de téléphone se range mieux dans une colonne numérique."
    reponse: faux
    explication: "En nombre, le 0 du début disparaît : on le range en texte."
    phrase: "Ranger un numéro de téléphone ou un code postal en nombre : le 0 initial disparaît."
  - affirmation: "Un texte se trie dans l'ordre des caractères : '10' passe avant '9'."
    reponse: vrai
    explication: "Le premier caractère compare '1' à '9'."
    phrase: "Un texte se trie dans l'ordre des caractères."
---

## Définition

Le type **`TEXT`** range des **chaînes de caractères** : noms, adresses, codes. Une valeur texte s'écrit entre apostrophes.

## Analogie

Une étiquette écrite à la main : on la lit, on la compare, mais on ne fait pas d'addition avec.

## En pratique

```sql
CREATE TABLE contact (nom TEXT, telephone TEXT);
INSERT INTO contact VALUES ('Ada', '0612345678');
SELECT telephone FROM contact;   -- le 0 du début est gardé
```

## Pièges courants

- Ranger un numéro de téléphone ou un code postal en nombre : le 0 initial disparaît.
- Ranger des nombres en texte pour calculer ensuite : le tri devient faux.

## À retenir

- `TEXT` range les chaînes de caractères.
- Un texte se trie dans l'ordre des caractères.
