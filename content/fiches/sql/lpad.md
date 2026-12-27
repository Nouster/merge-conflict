---
mot: LPAD
titre: LPAD
niveau: 3
voir_aussi: [VIEW, WINDOW]
docs:
  - titre: Documentation PostgreSQL – Fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "`LPAD` ajoute les caractères à droite de la chaîne."
    reponse: faux
    explication: "C'est `RPAD` qui complète à droite ; `LPAD` complète à gauche."
    phrase: "Confondre `LPAD` et `RPAD` : le premier complète à gauche, le second à droite."
  - affirmation: "`LPAD('42', 5, '0')` donne `00042`."
    reponse: vrai
    explication: "La chaîne est complétée à gauche jusqu'à 5 caractères."
    phrase: "`LPAD('42', 5, '0')` donne `00042`."
---

## Définition

**`LPAD(chaîne, longueur, motif)`** complète une chaîne à gauche avec le motif jusqu'à atteindre la longueur voulue. Si la chaîne est déjà plus longue, elle est tronquée à droite.

## Analogie

Des numéros de ticket écrits « 042 » plutôt que « 42 » : on met des zéros devant pour que tous aient la même largeur. Ça marche aussi pour aligner du texte.

## En pratique

```text
SELECT LPAD('42', 5, '0');    -- 00042
SELECT LPAD('abc', 5, '*');   -- **abc
SELECT LPAD('12345', 3, '0'); -- 123 (tronqué)
```

## Pièges courants

- Confondre `LPAD` et `RPAD` : le premier complète à gauche, le second à droite.
- Oublier la troncature : une chaîne trop longue est coupée sans avertissement.
- Passer un entier sans `::text` : PostgreSQL attend une chaîne.

## À retenir

- `LPAD(texte, longueur, motif)`.
- Complète à gauche, tronque si la chaîne est trop longue.
- `LPAD('42', 5, '0')` donne `00042`.
