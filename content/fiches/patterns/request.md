---
mot: "REQUEST"
titre: "Requête"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Chain Of Responsibility"
    url: https://refactoring.guru/fr/design-patterns/chain-of-responsibility
defis:
  - affirmation: "Les données d'une requête doivent être validées côté serveur."
    reponse: vrai
    explication: "Le client peut tout envoyer."
    phrase: "Une requête a une méthode et un chemin."
  - affirmation: "Une requête reçue est toujours sûre."
    reponse: faux
    explication: "Elle doit être vérifiée."
    phrase: "Faire confiance au contenu reçu."
---

## Définition

Une **requête** est la **demande envoyée par un client** : méthode, adresse, en-têtes, corps.

## Analogie

Le bon de commande remis au comptoir.

## En Java

```java
record Request(String method, String path) { }   // la demande
class Server {
    boolean isRead(Request r) { return r.method().equals("GET"); }
}
```

## Pièges courants

- Faire confiance au contenu reçu.
- Mettre un secret dans l'adresse.

## À retenir

- Une requête a une méthode et un chemin.
- Ses données se valident.
