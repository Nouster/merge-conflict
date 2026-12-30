---
mot: COLLECTION
titre: Collection Postman
niveau: 2
voir_aussi: [BRUNO, SERVERS]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/JSON
defis:
  - reponse: vrai
    affirmation: "Une collection regroupe des requêtes d'API sauvegardées."
    explication: "Elle se rejoue d'un clic."
    phrase: "Une collection regroupe des requêtes d'API sauvegardées."
  - reponse: faux
    affirmation: "Une collection Postman ne peut pas être partagée avec une équipe."
    explication: "Une collection exportée peut contenir des identifiants ; il faut les retirer avant partage."
    phrase: "Une collection exportée peut contenir des identifiants ; il faut les retirer avant partage."
---

## Définition

Une **collection** est un ensemble de requêtes d'API sauvegardées, souvent rangées en dossiers, pour les rejouer ou les partager. Postman l'exporte au format JSON.

## Analogie

C'est un album de photos : chaque requête est un cliché prêt à être revu.

## En pratique

```json
{
  "info": { "name": "Produits" },
  "item": []
}
```

## Pièges courants

- Une collection exportée peut contenir des identifiants ; il faut les retirer avant partage.
- Par défaut, une collection envoie les requêtes sans vérifier les réponses.

## À retenir

- Une collection regroupe des requêtes d'API sauvegardées.
- Postman exporte une collection au format JSON.
