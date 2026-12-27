---
mot: SQLITE
titre: SQLITE
niveau: 1
voir_aussi: [POSTGRES, MYSQL, SERVER]
docs:
  - titre: Documentation SQLite – Quand utiliser SQLite
    url: https://www.sqlite.org/whentouse.html
defis:
  - affirmation: "SQLite demande un serveur à lancer en permanence."
    reponse: faux
    explication: "SQLite n'a pas de serveur : le programme lit et écrit directement le fichier."
    phrase: "SQLite n'a pas de serveur."
  - affirmation: "Une base SQLite tient dans un seul fichier."
    reponse: vrai
    explication: "Toute la base, tables et index compris, est stockée dans un fichier unique."
    phrase: "Toute la base tient dans un fichier."
---

## Définition

**SQLite** est une base de données qui tient dans un fichier, sans serveur à installer : le programme lit et écrit directement ce fichier. Elle sert pour apprendre, pour les tests et pour les applications locales.

## Analogie

C'est un carnet de notes : tout est dans un seul objet que l'on ouvre quand on en a besoin, sans personnel pour le gérer.

## En pratique

```text
sqlite3 boutique.db
sqlite> .tables
```

## Pièges courants

- La croire réservée aux petits projets : elle est présente dans les navigateurs, Android et iOS.
- Penser que ses colonnes sont strictes sur les types : elle est souple et accepte des valeurs d'un autre type.

## À retenir

- SQLite n'a pas de serveur.
- Toute la base tient dans un fichier.
- Idéale pour apprendre, tester et les applications locales.
