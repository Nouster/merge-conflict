---
mot: NOSQL
titre: NOSQL
niveau: 1
voir_aussi: [TABLE, SCHEMA, JOINTURE]
docs:
  - titre: Documentation MongoDB
    url: https://www.mongodb.com/docs/
defis:
  - affirmation: "NoSQL veut dire que la base n'a aucune structure."
    reponse: faux
    explication: "Les bases NoSQL ont une structure, souvent plus souple que des tables fixes."
    phrase: "NoSQL ne veut pas dire sans structure."
  - affirmation: "Une base NoSQL stocke souvent des documents plutôt que des tables reliées."
    reponse: vrai
    explication: "Par exemple, un document JSON regroupe tout un objet au même endroit."
    phrase: "Une base NoSQL stocke souvent des documents."
---

## Définition

**NoSQL** désigne une famille de bases qui ne reposent pas sur des tables reliées entre elles. Elles stockent souvent des documents, des paires clé-valeur ou des graphes, et privilégient la souplesse et l'échelle.

## Analogie

Un classeur où chaque dossier contient tout ce qui concerne un client, plutôt qu'un fichier séparé pour chaque type de renseignement.

## En pratique

```text
{ "nom": "Ada", "commandes": [ { "id": 1, "total": 30 } ] }
```

## Pièges courants

- Choisir NoSQL par défaut : un modèle relationnel reste le plus simple pour des données reliées.
- Croire que l'absence de schéma supprime le besoin de vérifier les données.

## À retenir

- NoSQL ne veut pas dire sans structure.
- Une base NoSQL stocke souvent des documents.
- Pour des données fortement liées, le relationnel reste souvent le bon choix.
