---
mot: ANOMALY
titre: Anomalie de mise à jour
niveau: 3
voir_aussi: [UPDATE, DELETE, INSERT]
docs:
  - titre: Documentation PostgreSQL – Définition des données
    url: https://www.postgresql.org/docs/current/ddl.html
defis:
  - affirmation: "La base corrige seule les copies d'une même information quand on en modifie une."
    reponse: faux
    explication: "Elle ne sait pas que ces lignes représentent le même fait : il faut les mettre à jour toutes."
    phrase: "Croire que la base corrige seule les copies : elle ne sait pas qu'elles représentent le même fait."
  - affirmation: "Normaliser une table supprime la redondance qui cause ce type d'anomalie."
    reponse: vrai
    explication: "Chaque fait n'est écrit qu'à un seul endroit."
    phrase: "Normaliser la table pour supprimer la redondance."
---

## Définition

Une **anomalie de mise à jour** apparaît quand une même information est copiée dans plusieurs lignes : on en modifie une, les autres restent fausses. Elle disparaît quand chaque fait n'est stocké qu'à **un seul endroit**, ce que fait la normalisation.

## Analogie

Une même adresse écrite sur plusieurs enveloppes : si on corrige une enveloppe seulement, le courrier part encore à l'ancienne adresse.

## En pratique

```text
commande
id_cmd | client_id | nom_client | ville_client
10     | 1         | Ada        | Lyon
11     | 1         | Ada        | Paris   <- même client, deux villes
```

## Pièges courants

- Croire que la base corrige seule les copies : elle ne sait pas qu'elles représentent le même fait.
- Dupliquer une donnée pour éviter une jointure, sans prévoir de la mettre à jour partout.

## À retenir

- Une information, un seul endroit.
- Normaliser la table pour supprimer la redondance.
- L'anomalie se voit au moment de la mise à jour, pas à la lecture.
