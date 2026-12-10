---
mot: NATURELLE
titre: Clé naturelle
niveau: 2
voir_aussi: [SUBSTITUT, PRIMAIRE, UNIQUE]
docs:
  - titre: Wikipédia – Clé naturelle
    url: https://fr.wikipedia.org/wiki/Cl%C3%A9_naturelle
defis:
  - affirmation: "Une adresse e-mail est une clé naturelle qui ne change jamais."
    reponse: faux
    explication: "Les gens changent d'e-mail : une clé naturelle peut changer."
    phrase: "Prendre une donnée qui peut changer (e-mail, nom) : toutes les clés étrangères doivent suivre."
  - affirmation: "Une clé naturelle vient des données du métier."
    reponse: vrai
    explication: "ISBN, numéro de plaque, code pays."
    phrase: "Une clé naturelle vient des données du métier."
---

## Définition

Une **clé naturelle** est une donnée **du monde réel** qui identifie déjà chaque ligne : un ISBN pour un livre, un code pays ISO. On ne l'invente pas.

## Analogie

Le numéro de sécurité sociale : il existe avant même que tu entres dans le fichier.

## En pratique

```sql
CREATE TABLE pays (
  code TEXT PRIMARY KEY CHECK (length(code) = 2),   -- 'FR', 'DE' : norme ISO
  nom TEXT NOT NULL
);
INSERT INTO pays VALUES ('FR', 'France'), ('DE', 'Allemagne');
```

## Pièges courants

- Prendre une donnée qui peut changer (e-mail, nom) : toutes les clés étrangères doivent suivre.
- Prendre une donnée qui n'est unique qu'en apparence.

## À retenir

- Une clé naturelle vient des données du métier.
- On garde souvent une contrainte `UNIQUE` sur elle, avec un numéro comme clé.
