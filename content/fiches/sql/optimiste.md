---
mot: OPTIMISTE
titre: Verrouillage optimiste
niveau: 3
voir_aussi: [VERROU, TRANSACTION, DEADLOCK]
docs:
  - titre: Wikipédia – Contrôle de concurrence optimiste
    url: https://fr.wikipedia.org/wiki/Contr%C3%B4le_de_concurrence_optimiste
defis:
  - affirmation: "Le verrouillage optimiste bloque la ligne dès la lecture."
    reponse: faux
    explication: "C'est le pessimiste ; l'optimiste vérifie seulement à l'écriture."
    phrase: "L'optimiste vérifie une version au moment d'écrire."
  - affirmation: "Un `UPDATE` qui touche 0 ligne signale un conflit en verrouillage optimiste."
    reponse: vrai
    explication: "La version a changé entre-temps."
    phrase: "Un `UPDATE` qui touche 0 ligne signale un conflit."
---

## Définition

Le **verrouillage optimiste** ne bloque rien à la lecture. On garde un **numéro de version** dans la ligne, et l'écriture **vérifie** qu'il n'a pas changé. Sinon, quelqu'un est passé avant : on prévient ou on recommence.

## Analogie

Modifier une page de wiki : à l'enregistrement, on te dit si quelqu'un l'a changée pendant que tu écrivais.

## En pratique

```sql
CREATE TABLE article (id INTEGER PRIMARY KEY, titre TEXT, version INTEGER);
INSERT INTO article VALUES (1, 'Brouillon', 3);
UPDATE article SET titre = 'Final', version = version + 1
WHERE id = 1 AND version = 3;   -- 1 ligne : OK ; 0 ligne : conflit
SELECT changes();
```

## Pièges courants

- Oublier de tester le nombre de lignes touchées : le conflit passe inaperçu.
- L'utiliser quand les conflits sont fréquents : on recommence sans cesse.

## À retenir

- L'optimiste vérifie une version au moment d'écrire.
- Un `UPDATE` qui touche 0 ligne signale un conflit.
