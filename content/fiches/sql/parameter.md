---
mot: PARAMETER
titre: PARAMETER
niveau: 2
voir_aussi: [PREPARE, INJECTION, QUERY]
docs:
  - titre: Documentation PostgreSQL – PREPARE
    url: https://www.postgresql.org/docs/current/sql-prepare.html
defis:
  - affirmation: "Un paramètre est recopié dans le texte de la requête."
    reponse: faux
    explication: "Il est passé à part, ce qui évite l'injection."
    phrase: "Il est passé à part, ce qui évite l'injection."
  - affirmation: "Un paramètre évite d'écrire la valeur dans le texte SQL."
    reponse: vrai
    explication: "La valeur arrive séparément, au moment de l'exécution."
    phrase: "Valeur passée à part à une requête préparée."
---

## Définition

Un **paramètre** est une valeur passée à part à une requête préparée : la requête garde une place vide, et la valeur arrive au moment de l'exécution. Cela évite de la coller dans le texte SQL.

## Analogie

C'est un formulaire avec des cases à remplir : le modèle reste le même, seule la case change. L'analogie ne montre pas la protection contre l'injection, qui vient du fait que la valeur n'est jamais lue comme du SQL.

## En pratique

```text
-- Le ? (ou $1, :nom selon le pilote) est une place vide
SELECT nom FROM client WHERE ville = ?;

-- La valeur 'Lyon' est passée à part, au moment d'exécuter
-- Ex. en JDBC : ps.setString(1, "Lyon");
```

## Pièges courants

- Concaténer la valeur dans la chaîne SQL : on perd la protection et on ouvre l'injection.
- Confondre le marqueur (`?`, `$1`) selon le pilote : la syntaxe dépend de l'outil.

## À retenir

- Paramètre = valeur passée à part.
- Il protège contre l'injection SQL.
- Sa syntaxe varie selon le pilote.
- Il est passé à part, ce qui évite l'injection.
- Valeur passée à part à une requête préparée.
