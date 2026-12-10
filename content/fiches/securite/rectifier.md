---
mot: RECTIFIER
titre: Droit de rectification
niveau: 1
voir_aussi: [EFFACEMENT, RGPD, CNIL]
docs:
  - titre: CNIL – Le droit de rectification
    url: https://www.cnil.fr/fr/le-droit-de-rectification-corriger-vos-informations
defis:
  - affirmation: "Le service peut prendre six mois pour corriger une donnée."
    reponse: faux
    explication: "Il a un mois."
    phrase: "Le service doit répondre dans un mois."
  - affirmation: "Ce droit s'applique aussi aux données incomplètes."
    reponse: vrai
    explication: "On peut les faire compléter."
    phrase: "Ce droit vaut aussi pour les données incomplètes."
---

## Définition

Le **droit de rectification** permet de faire **corriger** une donnée **fausse**, périmée ou incomplète : une adresse, un nom mal orthographié. Le service doit répondre dans **un mois**. Un profil exact protège aussi la personne d'erreurs à son détriment.

## Analogie

Faire corriger une faute sur sa carte de cantine pour ne plus recevoir le mauvais menu.

## En pratique

```sql
CREATE TABLE clients (id INTEGER PRIMARY KEY, adresse TEXT);
UPDATE clients SET adresse = '12 rue des Lilas, Lyon' WHERE id = 42;
```

## Pièges courants

- Laisser une demande de correction sans réponse plus d'un mois.
- Corriger la base principale et oublier la copie de l'outil de facturation.

## À retenir

- Le service doit répondre dans un mois.
- Ce droit vaut aussi pour les données incomplètes.
