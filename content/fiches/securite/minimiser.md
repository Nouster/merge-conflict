---
mot: MINIMISER
titre: Minimisation des données
niveau: 1
voir_aussi: [FINALITE, RGPD, PSEUDONYME]
docs:
  - titre: CNIL – Les grands principes
    url: https://www.cnil.fr/fr/passer-laction/les-grands-principes-de-la-protection-des-donnees
defis:
  - affirmation: "Collecter un maximum de données « au cas où » est conseillé."
    reponse: faux
    explication: "On ne collecte que le nécessaire."
    phrase: "On ne collecte que le nécessaire."
  - affirmation: "Une donnée jamais collectée ne peut pas fuiter."
    reponse: vrai
    explication: "La meilleure protection."
    phrase: "Une donnée jamais collectée ne peut pas fuiter."
---

## Définition

**Minimiser**, c'est ne collecter et garder **que les données nécessaires** au but annoncé. Une lettre d'information a besoin d'un e-mail, pas d'une date de naissance. Moins de données, c'est moins de risques en cas de **fuite**.

## Analogie

Ne mettre dans sa valise que ce dont on a besoin pour le voyage.

## En pratique

```sql
-- Inscription à la lettre : un seul champ suffit
CREATE TABLE abonnes (email TEXT PRIMARY KEY, inscrit_le DATE);
```

## Pièges courants

- Ajouter des champs obligatoires « pour plus tard ».
- Garder des données pour toujours alors que le service n'en a plus besoin.

## À retenir

- On ne collecte que le nécessaire.
- Une donnée jamais collectée ne peut pas fuiter.
