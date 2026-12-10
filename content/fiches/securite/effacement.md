---
mot: EFFACEMENT
titre: Droit à l'effacement
niveau: 1
voir_aussi: [RGPD, RECTIFIER, OPPOSITION]
docs:
  - titre: CNIL – Le droit à l'effacement
    url: https://www.cnil.fr/fr/le-droit-leffacement-supprimer-vos-donnees-en-ligne
defis:
  - affirmation: "Le droit à l'effacement oblige à tout supprimer, sans exception."
    reponse: faux
    explication: "Certaines données doivent être gardées par la loi."
    phrase: "Certaines données doivent être gardées par obligation légale."
  - affirmation: "L'effacement concerne aussi les copies et les sauvegardes."
    reponse: vrai
    explication: "Selon des délais raisonnables."
    phrase: "L'effacement concerne aussi les copies."
---

## Définition

Le **droit à l'effacement** (ou droit à l'oubli) permet d'obtenir la **suppression** de ses données. Il a des **limites** : une facture doit être conservée pour la comptabilité. Il faut penser aux copies : exports, caches, sauvegardes.

## Analogie

Demander qu'on retire sa photo du panneau d'affichage du club.

## En pratique

```sql
CREATE TABLE comptes (id INTEGER PRIMARY KEY, email TEXT);
CREATE TABLE commentaires (id INTEGER PRIMARY KEY, auteur_id INT, texte TEXT);
-- Supprimer un compte et ses données liées
DELETE FROM commentaires WHERE auteur_id = 42;
DELETE FROM comptes WHERE id = 42;
```

## Pièges courants

- Désactiver un compte en le disant « supprimé » alors que tout reste en base.
- Oublier les copies dans les exports ou l'outil d'analyse.

## À retenir

- Certaines données doivent être gardées par obligation légale.
- L'effacement concerne aussi les copies.
