---
mot: MERISE
titre: Merise
niveau: 2
voir_aussi: [MCD, MODELISATION, ENTITE]
docs:
  - titre: Wikipédia – Merise (informatique)
    url: https://fr.wikipedia.org/wiki/Merise_(informatique)
defis:
  - affirmation: "Merise est un langage de requêtes concurrent de SQL."
    reponse: faux
    explication: "C'est une méthode de conception, pas un langage."
    phrase: "Merise est une méthode, pas un langage."
  - affirmation: "Merise passe du MCD au MLD puis au MPD."
    reponse: vrai
    explication: "Du conceptuel au logique, puis au physique."
    phrase: "Merise passe du MCD au MLD puis au MPD."
---

## Définition

**Merise** est une **méthode de conception** française née vers 1978. Pour les données, elle passe par trois modèles : le **MCD** (conceptuel), le **MLD** (logique, les tables) et le **MPD** (physique, le SQL).

## Analogie

Les plans d'une maison : l'esquisse, puis le plan coté, puis le plan de chantier.

## En pratique

```sql
-- MLD issu d'un MCD Merise : CLIENT (0,n) — passer — (1,1) COMMANDE
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id));
```

## Pièges courants

- Croire que Merise est connu partout : hors de France, on parle de diagramme entité-association ou UML.
- Dessiner les trois modèles pour un projet de trois tables.

## À retenir

- Merise est une méthode, pas un langage.
- Merise passe du MCD au MLD puis au MPD.
