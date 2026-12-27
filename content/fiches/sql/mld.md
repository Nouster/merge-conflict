---
mot: MLD
titre: MLD
niveau: 3
voir_aussi: ["MCD", "NORMALIZATION", "FOREIGN"]
docs:
  - titre: "Wikipédia (fr) – Merise"
    url: https://fr.wikipedia.org/wiki/Merise_(informatique)
defis:
  - affirmation: "Le MLD dépend du moteur de base de données choisi."
    reponse: faux
    explication: "Le MLD ignore le moteur ; c'est le MPD qui y est propre."
    phrase: "Il ignore le moteur."
  - affirmation: "Le MLD traduit les entités et associations du MCD en tables, colonnes et clés."
    reponse: vrai
    explication: "C'est l'étape entre le modèle conceptuel et le SQL."
    phrase: "Il traduit le MCD en tables, colonnes et clés."
---

## Définition

Le **modèle logique de données** (MLD) **traduit le MCD en tables, colonnes et clés étrangères**, sans encore le SQL propre à un moteur. Le MPD est ensuite le modèle physique, avec les types du moteur.

## Analogie

Le plan d'une maison : les pièces et leurs liens, avant de choisir la marque des fenêtres.

## En pratique

```text
MCD : Client -- passe -- Commande
MLD : CLIENT(id_client, nom)  ;  COMMANDE(id_commande, date, #id_client)
MPD : CREATE TABLE commande (...)   -- SQL d'un moteur précis
```

## Pièges courants

- Confondre MLD et MPD : le MLD n'a pas encore les types ni les index du moteur.
- Oublier les clés étrangères à cette étape : elles portent les liens du MCD.

## À retenir

- Il ignore le moteur.
- Il traduit le MCD en tables, colonnes et clés.
- MCD → MLD → MPD.
- Le MLD marque les clés (`#`) qui relient les tables.
