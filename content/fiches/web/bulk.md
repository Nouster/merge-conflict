---
mot: BULK
titre: Opérations en lot
niveau: 2
voir_aussi: [COLLECTION, CREATE]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - reponse: vrai
    affirmation: "Une opération bulk envoie plusieurs enregistrements en une requête."
    explication: "Elle réduit le nombre d'appels."
    phrase: "Une opération bulk envoie plusieurs enregistrements en une requête."
  - reponse: faux
    affirmation: "Une opération bulk échoue toujours en bloc, dès qu'un élément est invalide."
    explication: "Une opération en lot peut réussir en partie ; le client doit lire le détail des erreurs."
    phrase: "Une opération en lot peut réussir en partie ; le client doit lire le détail des erreurs."
---

## Définition

Une opération **bulk** envoie plusieurs enregistrements en une seule requête, au lieu d'un appel par élément. Elle réduit les allers-retours, mais une erreur partielle doit être signalée élément par élément.

## Analogie

C'est un colis groupé : une seule livraison pour plusieurs articles, mais chacun peut être refusé.

## En pratique

```http
POST /produits/lot HTTP/1.1
Host: api.exemple.com
Content-Type: application/json
```

## Pièges courants

- Une opération en lot peut réussir en partie ; le client doit lire le détail des erreurs.
- Un lot trop gros peut dépasser la limite de taille de requête du serveur.

## À retenir

- Une opération bulk envoie plusieurs enregistrements en une requête.
- Une erreur partielle doit être signalée élément par élément.
