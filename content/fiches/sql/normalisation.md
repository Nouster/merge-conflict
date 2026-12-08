---
mot: NORMALISATION
titre: Normalisation
niveau: 3
voir_aussi: [RELATIONNEL, ETRANGERE, INTEGRITE]
docs:
  - titre: Wikipédia – Forme normale
    url: https://fr.wikipedia.org/wiki/Forme_normale_(bases_de_donn%C3%A9es_relationnelles)
defis:
  - affirmation: "Stocker « java,sql,git » dans une seule colonne respecte la normalisation."
    reponse: faux
    explication: "Une liste dans une colonne viole la 1NF."
    phrase: "Stocker des listes dans une colonne (« java,sql,git »)."
  - affirmation: "On ne dénormalise qu'après avoir mesuré un problème de performance."
    reponse: vrai
    explication: "Pas « pour la performance » sans preuve."
    phrase: "Dénormaliser seulement après mesure."
---

## Définition

La **normalisation** organise les tables pour **éviter la redondance** et les incohérences. **1NF** : une seule valeur par case. **2NF** : chaque colonne dépend de toute la clé. **3NF** : aucune colonne ne dépend d'une autre colonne non-clé. En pratique, viser la 3NF, et dénormaliser seulement si une mesure le justifie.

## Analogie

Ne pas recopier l'adresse du client sur chaque facture : on note son numéro, et s'il déménage, on corrige l'adresse à un seul endroit.

## En pratique

```sql
-- Avant : la ville est répétée sur chaque commande (redondance)
-- commande(id, client_nom, client_ville, montant)

-- Après (3NF) : chaque information à un seul endroit
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id), montant REAL);
INSERT INTO client VALUES (1, 'Ada', 'Lyon');
INSERT INTO commande VALUES (10, 1, 30), (11, 1, 45);
UPDATE client SET ville = 'Paris' WHERE id = 1;     -- une seule mise à jour
```

## Pièges courants

- Dénormaliser « pour la performance » sans avoir mesuré.
- Découper à l'excès : des dizaines de jointures pour afficher une page.
- Stocker des listes dans une colonne (« java,sql,git »).

## À retenir

- 1NF, 2NF, 3NF : une information à un seul endroit.
- Moins de redondance, moins d'incohérences.
- Dénormaliser seulement après mesure.
