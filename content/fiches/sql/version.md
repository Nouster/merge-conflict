---
mot: VERSION
titre: VERSION
niveau: 3
voir_aussi: ["POSTGRES", "MYSQL", "SQLITE"]
docs:
  - titre: "Documentation PostgreSQL – Fonctions d'information système"
    url: https://www.postgresql.org/docs/current/functions-info.html
defis:
  - affirmation: "`version()` renvoie un nombre que l'on peut comparer directement."
    reponse: faux
    explication: "C'est une chaîne de caractères complète, pas un nombre."
    phrase: "C'est une chaîne de caractères complète, pas un nombre."
  - affirmation: "`SHOW server_version;` affiche la version du serveur PostgreSQL."
    reponse: vrai
    explication: "Une autre commande donne la version sous forme plus courte."
    phrase: "`SHOW server_version;` affiche aussi la version."
---

## Définition

`version()` renvoie la **version du serveur** sous forme de **chaîne de caractères** complète. Dans PostgreSQL, `SHOW server_version;` donne la version courte.

## Analogie

Le numéro de série inscrit sur un appareil : on le lit tel quel, sans en faire un calcul.

## En pratique

```text
SELECT version();
-- PostgreSQL 17.2 on x86_64-pc-linux-gnu, ...
SHOW server_version;   -- 17.2
```

## Pièges courants

- Comparer des versions en texte : '9.6' est « plus grand » que '10' en ordre alphabétique.
- Croire que `version()` renvoie un simple numéro : c'est une chaîne complète à analyser.

## À retenir

- C'est une chaîne de caractères complète, pas un nombre.
- `SHOW server_version;` affiche aussi la version.
- `version()` = chaîne complète.
- `SHOW server_version` = version courte.
