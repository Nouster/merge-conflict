---
mot: QUERY
titre: "Requête SQL"
niveau: 1
voir_aussi: ["DATABASE", "VERB"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Une requête SELECT lit des données sans les modifier."
    reponse: vrai
    explication: "Elle ne fait que consulter la table."
    phrase: "Une requête interroge"
  - affirmation: "Une requête SELECT supprime les lignes correspondantes."
    reponse: faux
    explication: "La suppression relève de DELETE."
    phrase: "Croire qu'une requête modifie toujours : `SELECT` ne fait que lire."
---

## Définition

Demande de **lecture** adressée à une base de données, souvent avec SELECT.

## Analogie

Comme poser une question précise au guichet d'une bibliothèque.

## En pratique

```text
SELECT nom FROM chats WHERE id = 3; -- requête de lecture
```

## Pièges courants

- Croire qu'une requête modifie toujours : `SELECT` ne fait que lire.
- Coller une valeur dans le texte SQL : c'est la porte ouverte à l'injection.

## À retenir

- Une requête interroge
- SELECT lit sans modifier
