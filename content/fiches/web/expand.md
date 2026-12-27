---
mot: EXPAND
titre: "Expansion de relations"
niveau: 2
voir_aussi: [ODATA, FIELDS]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Développer toutes les relations par défaut peut alourdir inutilement la réponse."
    reponse: vrai
    explication: "Le client reçoit des données dont il n'a pas besoin, ce qui ralentit l'échange."
    phrase: "Tout développer par défaut : la réponse grossit et ralentit, même quand le client n'en a pas besoin."
  - affirmation: "Développer une relation ne coûte jamais rien au serveur."
    reponse: faux
    explication: "Chaque relation développée ajoute du travail côté serveur et côté base de données."
    phrase: "Croire qu'expand ne coûte rien : chaque relation développée alourdit la requête."
---

## Définition

**Développer** (expand) une relation consiste à inclure les ressources liées directement dans la réponse, au lieu de multiplier les appels. En OData, cela passe par le paramètre `$expand`.

## Analogie

Demander la commande et son client sur le même ticket, au lieu de repasser deux fois au guichet.

## En pratique

```http
GET /commandes/9?$expand=client HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Tout développer par défaut : la réponse grossit et ralentit, même quand le client n'en a pas besoin.
- Croire qu'expand ne coûte rien : chaque relation développée alourdit la requête.

## À retenir

- Développer = inclure les ressources liées.
- Le coût se paie en taille de réponse et en travail serveur.
