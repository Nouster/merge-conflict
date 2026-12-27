---
mot: NORMALIZATION
titre: NORMALIZATION
niveau: 3
voir_aussi: [DUPLICATE, MODEL, DESIGN]
docs:
  - titre: Wikipédia – Normalisation de base de données
    url: https://en.wikipedia.org/wiki/Database_normalization
defis:
  - affirmation: "Normaliser évite qu'une même information soit écrite à plusieurs endroits."
    reponse: vrai
    explication: "Une information, un seul endroit : moins de doublons, moins d'incohérences."
    phrase: "Une information, un seul endroit."
  - affirmation: "Normaliser augmente toujours la vitesse des lectures."
    reponse: faux
    explication: "Trop de tables oblige à des jointures ; l'analyse dénormalise parfois exprès."
    phrase: "Trop normaliser multiplie les jointures."
---

## Définition

La **normalisation** découpe les tables pour que chaque information ne soit écrite qu'à un seul endroit. Elle évite les doublons, donc les incohérences quand une valeur change.

## Analogie

Une adresse écrite une seule fois dans un carnet, avec un renvoi depuis chaque lettre : changer de domicile ne demande qu'une correction.

## En pratique

```text
-- Avant : la ville est répétée sur chaque commande
commande(id, client, ville_client)

-- Après : la ville n'est écrite qu'une fois
client(id, nom, ville)
commande(id, client_id)
```

## Pièges courants

- Trop normaliser multiplie les jointures, ce qui ralentit certaines lectures.
- Dénormaliser volontairement pour l'analyse est un choix assumé, pas une erreur.

## À retenir

- Une information, un seul endroit.
- Les formes normales (1NF, 2NF, 3NF) sont des étapes de ce découpage.
- Dénormaliser est un choix délibéré pour la lecture.
- Trop normaliser multiplie les jointures.
