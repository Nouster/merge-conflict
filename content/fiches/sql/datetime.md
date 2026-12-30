---
mot: DATETIME
titre: DATETIME
niveau: 1
voir_aussi: [DATE, TIME, MYSQL]
docs:
  - titre: Documentation MySQL – Types date et heure
    url: https://dev.mysql.com/doc/refman/8.0/en/datetime.html
defis:
  - affirmation: "Le type `DATETIME` de MySQL garde le fuseau horaire de la saisie."
    reponse: faux
    explication: "DATETIME n'enregistre aucun fuseau horaire ; c'est à l'application de le gérer."
    phrase: "Croire que `DATETIME` gère les fuseaux horaires : il ne le fait pas, contrairement à `TIMESTAMP` de MySQL, qui convertit en UTC."
  - affirmation: "Dans SQLite, une date stockée au format `AAAA-MM-JJ hh:mm:ss` se compare correctement par ordre alphabétique."
    reponse: vrai
    explication: "Ce format va du plus grand au plus petit, donc l'ordre du texte suit l'ordre des dates."
    phrase: "Dans SQLite, utiliser le format ISO `AAAA-MM-JJ hh:mm:ss`."
---

## Définition

**`DATETIME`** est un type MySQL qui garde à la fois **le jour et l'heure**, au format `AAAA-MM-JJ hh:mm:ss`. Il ne stocke pas de fuseau horaire.

## Analogie

Écrire sur un agenda « 14 mars, 9 h 30 ». Le lieu n'est pas écrit : si le rendez-vous est à l'étranger, il faut savoir de quel fuseau on parle.

## En pratique

```sql
CREATE TABLE commande (id INTEGER PRIMARY KEY, passee_le DATETIME NOT NULL);
-- SQLite accepte le mot DATETIME mais le stocke en texte
INSERT INTO commande (passee_le) VALUES ('2026-03-14 09:30:00'), ('2026-03-15 18:05:00');

SELECT id, passee_le FROM commande WHERE passee_le >= '2026-03-15';
```

## Pièges courants

- Croire que `DATETIME` gère les fuseaux horaires : il ne le fait pas, contrairement à `TIMESTAMP` de MySQL, qui convertit en UTC.
- Dans SQLite, saisir des dates dans un format libre : les comparaisons deviennent fausses.

## À retenir

- `DATETIME` : jour et heure, sans fuseau.
- Dans SQLite, utiliser le format ISO `AAAA-MM-JJ hh:mm:ss`.
- Gérer le fuseau horaire dans l'application.
