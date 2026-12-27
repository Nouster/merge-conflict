---
mot: MYSQL
titre: MYSQL
niveau: 1
voir_aussi: [SQLITE, POSTGRES, SERVER]
docs:
  - titre: Documentation officielle de MySQL
    url: https://dev.mysql.com/doc/
defis:
  - affirmation: "MySQL fonctionne sans serveur, dans un simple fichier."
    reponse: faux
    explication: "MySQL est un serveur ; c'est SQLite qui tient dans un fichier."
    phrase: "MySQL est un serveur de bases de données."
  - affirmation: "MySQL est un système de gestion de bases très répandu sur le web."
    reponse: vrai
    explication: "Il équipe de nombreux sites et applications web."
    phrase: "Il est très répandu sur le web."
---

## Définition

**MySQL** est un système de gestion de bases de données très répandu sur le web, aujourd'hui édité par Oracle. Comme PostgreSQL, c'est un serveur auquel des clients se connectent.

## Analogie

C'est un entrepôt tenu par un gestionnaire : on lui envoie des demandes, il range et restitue les marchandises.

## En pratique

```text
mysql -u app -p boutique
# mysql demande ensuite le mot de passe
```

## Pièges courants

- Mettre des noms de colonnes entre guillemets doubles : par défaut dans MySQL, ce sont des chaînes de texte. On utilise les accents graves (`` ` ``).
- Supposer que la syntaxe est identique à PostgreSQL : certaines fonctions et certains types diffèrent.

## À retenir

- MySQL est un serveur de bases de données.
- Il est très répandu sur le web.
- Vérifier la syntaxe propre au moteur utilisé.
