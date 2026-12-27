---
mot: STAGE
titre: STAGE
niveau: 2
voir_aussi: [STAGING, COPY]
docs:
  - titre: Documentation PostgreSQL – remplir une base de données
    url: https://www.postgresql.org/docs/current/populate.html
defis:
  - affirmation: "Une zone de stage remplace les tables finales."
    reponse: faux
    explication: "Elle sert d'étape intermédiaire ; les tables finales restent la destination."
    phrase: "où l'on dépose des données brutes avant de les nettoyer et de les charger dans les tables finales"
  - affirmation: "La zone de stage sert de tampon entre les données brutes et les tables finales."
    reponse: vrai
    explication: "Les données y sont vérifiées et nettoyées avant d'être chargées."
    phrase: "La zone de stage sert de tampon entre les données brutes et les tables finales."
---

## Définition

**Une zone de stage** (*staging*) est une table intermédiaire où l'on dépose des données brutes avant de les nettoyer et de les charger dans les tables finales. Elle permet de vérifier les données sans toucher à la production.

## Analogie

La zone de réception d'un entrepôt : les cartons sont contrôlés avant d'être rangés dans les rayons.

## En pratique

```sql
CREATE TABLE stage_client (nom TEXT, ville TEXT);
CREATE TABLE client (nom TEXT NOT NULL, ville TEXT);
INSERT INTO stage_client VALUES ('  Ada ', 'Lyon'), (NULL, 'Paris'), ('Alan', 'Nantes');

-- La zone de stage sert de tampon : on nettoie avant de charger
INSERT INTO client (nom, ville)
SELECT TRIM(nom), ville
FROM stage_client
WHERE nom IS NOT NULL;
```

## Pièges courants

- Charger directement les données brutes dans la table finale : une valeur invalide casse ensuite toute la suite.
- Oublier de vider la zone de stage après chargement : la prochaine importation la mélange aux anciennes données.

## À retenir

- La zone de stage sert de tampon entre les données brutes et les tables finales.
- On y nettoie et vérifie avant de charger.
- Une zone de stage vide après chaque chargement reste propre.
