---
mot: BFF
titre: BFF (Backend for Frontend)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation BFF (Backend for Frontend)
  url: https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends
defis:
- affirmation: Un BFF adapte les réponses aux besoins d'une interface précise.
  reponse: vrai
  explication: Un BFF sert une seule famille de clients.
  phrase: Un BFF sert une seule famille de clients.
- affirmation: Les règles métier ont leur place dans le BFF.
  reponse: faux
  explication: Les garder dans les services et limiter le BFF à l'adaptation.
  phrase: 'Mettre les règles métier dans le BFF : les garder dans les services et limiter le BFF à l''adaptation.'
---

## Définition

Un BFF est **une API intermédiaire dédiée à un type d'interface**. Chaque client reçoit les données dans la forme qui lui convient, sans alourdir une API commune.

## Analogie

Un même traiteur prépare un plateau pour le bureau et un autre pour un mariage.

## En pratique

```text
mobile -> BFF mobile -> service commandes
                    -> service clients
web    -> BFF web    -> service commandes   # un backend par interface
                    -> service stocks
```

## Pièges courants

- Mettre les règles métier dans le BFF : les garder dans les services et limiter le BFF à l'adaptation.
- Créer un BFF par écran : en prévoir un par type de client.

## À retenir

- Un BFF sert une seule famille de clients.
- Il agrège et adapte les réponses.
