---
mot: EPOCH
titre: EPOCH
niveau: 2
voir_aussi: [DATE, DATETIME, TIMEZONE]
docs:
  - titre: Documentation PostgreSQL – Fonctions date et heure
    url: https://www.postgresql.org/docs/current/functions-datetime.html
defis:
  - affirmation: "L'époque Unix commence le 1er janvier 2000."
    reponse: faux
    explication: "Elle commence le 1er janvier 1970."
    phrase: "Instant zéro depuis lequel l'informatique compte les secondes : 1er janvier 1970."
  - affirmation: "Le compte de secondes depuis l'époque est exprimé en UTC."
    reponse: vrai
    explication: "Le fuseau horaire ne change pas ce nombre."
    phrase: "Les secondes sont comptées en UTC."
---

## Définition

**L'époque** (`EPOCH`) est l'instant zéro depuis lequel l'informatique compte les secondes : le 1er janvier 1970 à 0 h UTC. Une date stockée sous forme de nombre de secondes se lit toujours par rapport à cette origine.

## Analogie

C'est le point zéro d'un compteur kilométrique : toutes les distances s'y rattachent. L'analogie tient, sauf que le compteur ne tient pas compte du fuseau horaire.

## En pratique

```sql
-- SQLite : strftime('%s', ...) donne le nombre de secondes depuis l'époque
SELECT strftime('%s', '1970-01-01 00:00:00') AS zero;   -- 0
SELECT strftime('%s', '2000-01-01 00:00:00') AS an_2000; -- 946684800
```

## Pièges courants

- Croire que l'époque commence en 2000 : c'est le 1er janvier 1970.
- Oublier le fuseau horaire quand on convertit une date lue en heure locale.

## À retenir

- Époque = 1er janvier 1970, 0 h UTC.
- Les secondes sont comptées en UTC.
- Le nom de la fonction de conversion dépend du moteur.
- Instant zéro depuis lequel l'informatique compte les secondes : 1er janvier 1970.
