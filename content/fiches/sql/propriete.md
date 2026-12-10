---
mot: PROPRIETE
titre: Propriété
niveau: 2
voir_aussi: [ENTITE, DOMAINE, COLONNE]
docs:
  - titre: Wikipédia – Modèle entité-association
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_entit%C3%A9-association
defis:
  - affirmation: "Une propriété à plusieurs valeurs se range dans une seule colonne séparée par des virgules."
    reponse: faux
    explication: "Elle devient une table à part."
    phrase: "Une propriété à plusieurs valeurs devient une table."
  - affirmation: "Une propriété d'entité devient une colonne de table."
    reponse: vrai
    explication: "Le nom d'un client devient `client.nom`."
    phrase: "Une propriété devient une colonne."
---

## Définition

Une **propriété** (ou attribut) décrit une entité : le nom, l'e-mail d'un client. Elle devient une **colonne** ; si elle a **plusieurs valeurs**, elle devient une table.

## Analogie

Les champs d'une carte d'identité : nom, prénom, date de naissance.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, email TEXT);
-- Plusieurs téléphones par client : une table à part
CREATE TABLE telephone (client_id INTEGER REFERENCES client(id), numero TEXT);
```

## Pièges courants

- Ranger une liste dans une colonne (`'06…, 07…'`) : impossible à chercher proprement.
- Ranger une valeur calculable (l'âge) au lieu de sa source (la date de naissance).

## À retenir

- Une propriété devient une colonne.
- Une propriété à plusieurs valeurs devient une table.
