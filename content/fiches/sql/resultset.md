---
mot: RESULTSET
titre: RESULTSET
niveau: 2
voir_aussi: [CURSEUR, QUERY]
docs:
  - titre: Documentation Java – ResultSet (JDBC)
    url: https://docs.oracle.com/javase/8/docs/api/java/sql/ResultSet.html
defis:
  - affirmation: "Un ResultSet se lit directement, sans appeler next()."
    reponse: faux
    explication: "Il faut appeler next() pour passer à la première ligne."
    phrase: "Oublier que `rs.next()` doit être appelé avant de lire la première ligne : sans cela, on lit hors des données."
  - affirmation: "Le ResultSet se parcourt ligne par ligne avec next()."
    reponse: vrai
    explication: "Chaque appel à next() avance d'une ligne et renvoie false à la fin."
    phrase: "Le `ResultSet` se parcourt ligne par ligne avec `next()`."
---

## Définition

**Un `ResultSet`** est l'objet Java (JDBC) qui contient les lignes renvoyées par une requête `SELECT`. Le `ResultSet` se parcourt ligne par ligne avec `next()`, et il est lié à la connexion : on le ferme une fois lu, comme un curseur.

## Analogie

Un rouleau de tickets de caisse : on les déroule un par un, puis on range le rouleau quand on a fini.

## En pratique

```text
// Java (JDBC)
try (ResultSet rs = stmt.executeQuery("SELECT nom FROM client")) {
    while (rs.next()) {
        System.out.println(rs.getString("nom"));
    }
}
```

## Pièges courants

- Oublier que `rs.next()` doit être appelé avant de lire la première ligne : sans cela, on lit hors des données.
- Garder un `ResultSet` ouvert trop longtemps : il consomme des ressources côté base.

## À retenir

- Le `ResultSet` se parcourt ligne par ligne avec `next()`.
- On le ferme dès qu'on a fini de le lire, idéalement avec `try`.
- Il vient toujours d'une requête.
