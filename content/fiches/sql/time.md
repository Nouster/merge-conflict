---
mot: TIME
titre: TIME
niveau: 1
voir_aussi: ["DATE", "DATETIME", "TYPE"]
docs:
  - titre: "Documentation PostgreSQL – Types date et heure"
    url: https://www.postgresql.org/docs/current/datatype-datetime.html
defis:
  - affirmation: "Le type TIME garde une heure, sans le jour."
    reponse: vrai
    explication: "Pour garder le jour, on utilise DATE ou DATETIME."
    phrase: "TIME = une heure seule."
  - affirmation: "Le type TIME garde aussi le jour."
    reponse: faux
    explication: "Pour le jour : DATE ou DATETIME."
    phrase: "Croire que TIME garde le jour : il faut DATE ou DATETIME."
---

## Définition

Le type **TIME** stocke une heure, sans le jour. Il sert pour des horaires : ouverture, fermeture, créneau. SQLite n’a pas de type TIME : on stocke alors du texte au format `HH:MM`.

## Analogie

Un horaire affiché sur une porte de magasin : on lit l’heure, sans la date du jour.

## En pratique

```text
CREATE TABLE horaire (ouverture TIME, fermeture TIME);
-- PostgreSQL : l’heure s’écrit au format HH:MM
INSERT INTO horaire VALUES ('09:00', '18:30');
```

## Pièges courants

- Croire que TIME garde le jour : il faut DATE ou DATETIME.
- Stocker des heures sans fuseau quand elles en ont besoin : TIME ne gère pas le fuseau horaire.

## À retenir

- TIME = une heure seule.
- Pour le jour, DATE ou DATETIME.
- SQLite : texte HH:MM.
