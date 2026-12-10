---
mot: CARDINALITE
titre: Cardinalité
niveau: 2
voir_aussi: [ENTITE, LIAISON, ETRANGERE]
docs:
  - titre: Wikipédia – Modèle entité-association
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_entit%C3%A9-association
defis:
  - affirmation: "Une association plusieurs-à-plusieurs se traduit par une clé étrangère."
    reponse: faux
    explication: "Elle demande une table de liaison."
    phrase: "Plusieurs-à-plusieurs donne une table de liaison."
  - affirmation: "En notation Merise, « 0,n » veut dire « zéro ou plusieurs »."
    reponse: vrai
    explication: "Le premier nombre est le minimum, le second le maximum."
    phrase: "« 0,n » : minimum 0, maximum plusieurs."
---

## Définition

Une **cardinalité** dit **combien de fois au minimum et au maximum** une entité participe à un lien : un client passe **0,n** commandes, une commande est passée par **1,1** client.

## Analogie

Les règles d'un club : un adhérent peut s'inscrire à 0 ou plusieurs activités, une activité a 1 seul responsable.

## En pratique

```sql
-- 1 client — 0,n commandes : la clé étrangère va côté « plusieurs »
CREATE TABLE client (id INTEGER PRIMARY KEY);
CREATE TABLE commande (
  id INTEGER PRIMARY KEY,
  client_id INTEGER NOT NULL REFERENCES client(id)   -- 1,1 : obligatoire
);
```

## Pièges courants

- Oublier le minimum : « 1,1 » se traduit par `NOT NULL`, « 0,1 » l'autorise vide.
- Poser la clé étrangère du mauvais côté.

## À retenir

- « 0,n » : minimum 0, maximum plusieurs.
- Plusieurs-à-plusieurs donne une table de liaison.
