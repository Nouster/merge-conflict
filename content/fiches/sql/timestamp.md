---
mot: TIMESTAMP
titre: Date et heure (TIMESTAMP)
niveau: 3
voir_aussi: [DATE, DATETIME, DEFAULT]
docs:
  - titre: Documentation PostgreSQL – Types date/heure
    url: https://www.postgresql.org/docs/current/datatype-datetime.html
defis:
  - affirmation: "now() donne toujours l'heure exacte de chaque insertion, même dans une longue transaction."
    reponse: faux
    explication: "now() donne l'heure de début de la transaction en cours."
    phrase: "now() donne l'heure de début de transaction, pas l'heure exacte de l'insertion si la transaction est longue."
  - affirmation: "TIMESTAMP WITH TIME ZONE gère le fuseau horaire, contrairement à TIMESTAMP seul."
    reponse: vrai
    explication: "Pour un événement, la version avec fuseau évite les décalages selon le serveur."
    phrase: "Préférer WITH TIME ZONE pour les événements."
---

## Définition

**`TIMESTAMP`** stocke une **date et une heure**. Avec `DEFAULT now()`, la base remplit la colonne à l'insertion. Pour un événement, préférer `WITH TIME ZONE` qui gère le fuseau.

## Analogie

Le tampon d'un bureau de poste, qui date le courrier au moment de la prise en charge. Il indique l'heure du bureau, pas celle où la lettre a été écrite.

## En pratique

```text
CREATE TABLE message (
  id INTEGER PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```

## Pièges courants

- Mélanger TIMESTAMP sans fuseau et heures locales : un décalage d'une heure apparaît selon le serveur.
- now() donne l'heure de début de transaction, pas l'heure exacte de l'insertion si la transaction est longue.

## À retenir

- Date et heure dans une colonne.
- Préférer WITH TIME ZONE pour les événements.
- DEFAULT now() remplit la colonne à l'insertion.
