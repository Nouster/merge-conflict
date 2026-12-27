---
mot: MAPPER
titre: MAPPER
niveau: 2
voir_aussi: [ORM, RESULTSET, MODEL]
docs:
  - titre: Documentation JDBC PostgreSQL
    url: https://jdbc.postgresql.org/documentation/
defis:
  - affirmation: "Un mapper stocke les données à la place de la table."
    reponse: faux
    explication: "Il ne fait que convertir les lignes en objets ; la table reste la source."
    phrase: "Objet qui convertit les lignes SQL en objets du code."
  - affirmation: "Un mapper réduit le code répétitif de lecture des résultats."
    reponse: vrai
    explication: "Il lit les colonnes à la place du développeur."
    phrase: "Il lit les colonnes à la place du développeur."
---

## Définition

Un **mapper** est un objet qui convertit les lignes SQL en objets du code, et inversement. Il fait la correspondance entre les colonnes d'une table et les champs d'une classe.

## Analogie

C'est un traducteur entre deux langues : la base parle en lignes, le code parle en objets. Le traducteur ne change pas le sens du texte, il le reformule.

## En pratique

```text
-- Sans mapper (JDBC) : on lit chaque colonne à la main
ResultSet rs = stmt.executeQuery("SELECT id, nom FROM client");
while (rs.next()) {
    Client c = new Client(rs.getInt("id"), rs.getString("nom"));
}
-- Avec un mapper (ORM), la conversion est déclarée une fois.
```

## Pièges courants

- Croire que le mapper remplace la base : il ne fait que traduire les résultats.
- Lire des colonnes en double à la main quand un mapper s'en charge.

## À retenir

- Mapper = lignes SQL vers objets du code.
- La base reste la source des données.
- Un ORM est une forme courante de mapper.
- Objet qui convertit les lignes SQL en objets du code.
- Il lit les colonnes à la place du développeur.
