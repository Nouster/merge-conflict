---
mot: MODELISATION
titre: Modélisation des données
niveau: 2
voir_aussi: [MCD, ENTITE, SCHEMA, DEPENDANCE]
docs:
  - titre: Wikipédia – Modèle entité-association
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_entit%C3%A9-association
defis:
  - affirmation: "On modélise une fois les tables créées."
    reponse: faux
    explication: "On modélise avant : changer un dessin coûte moins qu'une migration."
    phrase: "On modélise avant de créer les tables."
  - affirmation: "Une bonne modélisation part d'exemples réels : une vraie facture, une vraie commande."
    reponse: vrai
    explication: "Les cas concrets révèlent les liens."
    phrase: "Une bonne modélisation part d'exemples réels."
---

## Définition

La **modélisation** transforme le **métier** en modèle : entités, propriétés, liens et cardinalités, puis tables, clés et contraintes. Elle se fait **avant** d'écrire le SQL.

## Analogie

Dessiner un patron avant de couper le tissu.

## En pratique

```sql
-- « Un client passe des commandes de plusieurs produits » devient :
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT, prix REAL);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id));
CREATE TABLE ligne_commande (
  commande_id INTEGER REFERENCES commande(id),
  produit_id INTEGER REFERENCES produit(id),
  quantite INTEGER,
  PRIMARY KEY (commande_id, produit_id)
);
```

## Pièges courants

- Copier un tableur tel quel en une seule table.
- Modéliser pour tous les cas imaginables : on modélise le besoin réel.

## À retenir

- On modélise avant de créer les tables.
- Une bonne modélisation part d'exemples réels.
