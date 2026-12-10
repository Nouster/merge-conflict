---
mot: SGBD
titre: SGBD
niveau: 1
voir_aussi: [BASE, SQL, REQUETE]
docs:
  - titre: Wikipédia – Système de gestion de base de données
    url: https://fr.wikipedia.org/wiki/Syst%C3%A8me_de_gestion_de_base_de_donn%C3%A9es
defis:
  - affirmation: "SQLite a besoin d'un serveur lancé à part pour fonctionner."
    reponse: faux
    explication: "C'est une bibliothèque intégrée au programme ; PostgreSQL, lui, est un serveur."
    phrase: "SQLite est une bibliothèque, PostgreSQL un serveur."
  - affirmation: "Un SGBD vérifie les règles des tables à chaque écriture."
    reponse: vrai
    explication: "Il refuse une ligne qui viole une contrainte."
    phrase: "Un SGBD range, exécute et protège."
---

## Définition

Un **SGBD** (*système de gestion de base de données*) est le logiciel qui **range** les données, **exécute** les requêtes et **protège** les règles : SQLite, PostgreSQL, MySQL, Oracle…

## Analogie

Le bibliothécaire : on lui demande un livre, il sait où il est rangé et vérifie qui l'emprunte.

## En pratique

```sql
SELECT sqlite_version();   -- la version du SGBD qui répond
```

## Pièges courants

- Croire que tous les SGBD parlent le même SQL : chacun a ses variantes.
- Choisir un SGBD serveur pour un petit outil local : SQLite suffit souvent.

## À retenir

- Un SGBD range, exécute et protège.
- SQLite est une bibliothèque, PostgreSQL un serveur.
