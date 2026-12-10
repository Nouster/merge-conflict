---
mot: ANOMALIE
titre: Anomalie de mise à jour
niveau: 2
voir_aussi: [DEPENDANCE, MODELISATION, DOUBLON]
docs:
  - titre: Wikipédia – Normalisation (bases de données relationnelles)
    url: https://fr.wikipedia.org/wiki/Forme_normale_(bases_de_donn%C3%A9es_relationnelles)
defis:
  - affirmation: "Une anomalie ne peut venir que d'un bug de l'application."
    reponse: faux
    explication: "Elle vient d'un schéma qui répète les données."
    phrase: "Une anomalie vient d'un schéma qui répète les données."
  - affirmation: "Supprimer la seule commande d'un client peut effacer toute trace de ce client."
    reponse: vrai
    explication: "C'est une anomalie de suppression."
    phrase: "Supprimer une ligne peut effacer une information qui n'était rangée que là."
---

## Définition

Une **anomalie** est une incohérence due à une donnée **stockée plusieurs fois** : on la corrige à un endroit et pas à l'autre (mise à jour), on ne peut pas l'ajouter seule (insertion), ou on la perd en effaçant autre chose (suppression).

## Analogie

Un numéro de téléphone noté dans trois carnets : on n'en corrige qu'un, et les deux autres mentent.

## En pratique

```sql
CREATE TABLE commande (id INTEGER, client TEXT, ville_client TEXT);
INSERT INTO commande VALUES (1, 'Ada', 'Lyon'), (2, 'Ada', 'Lyon');
UPDATE commande SET ville_client = 'Paris' WHERE id = 1;
SELECT DISTINCT ville_client FROM commande WHERE client = 'Ada';   -- Lyon et Paris !
```

## Pièges courants

- Répéter une information dans chaque ligne au lieu de la ranger une fois.
- Corriger les anomalies à la main au lieu de revoir le schéma.

## À retenir

- Une anomalie vient d'un schéma qui répète les données.
- Supprimer une ligne peut effacer une information qui n'était rangée que là.
