---
mot: FACT
titre: FACT
niveau: 2
voir_aussi: [STAR, GROUP, JOINTURE]
docs:
  - titre: Documentation PostgreSQL – Tables et schémas
    url: https://www.postgresql.org/docs/current/ddl.html
defis:
  - affirmation: "Une table de faits contient surtout du texte descriptif."
    reponse: faux
    explication: "Elle contient surtout des mesures et des clés vers les dimensions."
    phrase: "Elle contient les mesures et des clés vers les dimensions."
  - affirmation: "Chaque ligne d'une table de faits décrit un événement mesuré."
    reponse: vrai
    explication: "Une vente, un passage, un achat : une ligne par événement."
    phrase: "Chaque ligne décrit un événement mesuré."
---

## Définition

Une **table de faits** est la table centrale d'un entrepôt de données. Elle enregistre les événements mesurés, comme une vente ou une quantité, et elle pointe vers des tables de dimensions (produit, date, client) par des clés.

## Analogie

C'est le journal de caisse d'un magasin : chaque ligne est une vente, avec le montant et des renvois vers le produit et le client. Le journal ne décrit pas en détail chaque produit : ce sont les dimensions qui le font.

## En pratique

```sql
CREATE TABLE dim_produit (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE fait_vente (
  id INTEGER PRIMARY KEY,
  produit_id INTEGER REFERENCES dim_produit (id),
  quantite INTEGER,
  montant REAL
);
INSERT INTO dim_produit VALUES (1, 'Pain'), (2, 'Lait');
INSERT INTO fait_vente VALUES (1, 1, 2, 5.0), (2, 2, 1, 1.2), (3, 1, 3, 7.5);

SELECT d.nom, SUM(f.montant) AS total
FROM fait_vente f
JOIN dim_produit d ON d.id = f.produit_id
GROUP BY d.nom;
```

## Pièges courants

- Mettre des textes descriptifs dans la table de faits : ils vont dans les dimensions.
- Confondre une mesure à additionner (montant) avec un identifiant (produit_id), qu'on ne doit pas sommer.

## À retenir

- Faits = événements mesurés, une ligne chacun.
- Dimensions = le contexte : qui, quoi, quand.
- Les mesures se somment, les identifiants non.
- Elle contient les mesures et des clés vers les dimensions.
- Chaque ligne décrit un événement mesuré.
