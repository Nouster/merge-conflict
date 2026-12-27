---
mot: SYSDATE
titre: SYSDATE
niveau: 2
voir_aussi: [NOW, CURDATE, DATETIME]
docs:
  - titre: Documentation Oracle – SYSDATE
    url: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SYSDATE.html
defis:
  - affirmation: "`SYSDATE` donne la date du client qui se connecte."
    reponse: faux
    explication: "Il donne la date et l'heure du serveur."
    phrase: "Mot d'Oracle qui donne la date et l'heure du serveur."
  - affirmation: "`NOW()` est l'équivalent courant dans PostgreSQL et MySQL."
    reponse: vrai
    explication: "Il renvoie la date et l'heure courantes du serveur."
    phrase: "`NOW()` est l'équivalent courant dans PostgreSQL et MySQL."
---

## Définition

**`SYSDATE`** est un mot d'Oracle qui donne la date et l'heure du serveur de base de données, au moment de l'appel. Il ne prend pas d'argument, et sa valeur change à chaque exécution.

## Analogie

C'est l'horloge murale d'une salle commune : tout le monde lit la même heure, celle du lieu. L'analogie ne montre pas le fuseau horaire, qui dépend du serveur.

## En pratique

```text
-- Oracle : une ligne, la date du serveur
SELECT SYSDATE FROM dual;

-- PostgreSQL et MySQL : NOW() joue le même rôle
SELECT NOW();
```

## Pièges courants

- Croire que `SYSDATE` est l'heure du poste client : c'est celle du serveur.
- Utiliser `SYSDATE` dans une requête sans savoir le fuseau du serveur.

## À retenir

- `SYSDATE` = date et heure du serveur (Oracle).
- `NOW()` en PostgreSQL et MySQL.
- Attention au fuseau horaire.
- Mot d'Oracle qui donne la date et l'heure du serveur.
- `NOW()` est l'équivalent courant dans PostgreSQL et MySQL.
