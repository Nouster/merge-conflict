---
mot: CONTRACT
titre: "Test de contrat"
niveau: 3
voir_aussi: [PACT, CONTAINERS, API]
docs:
  - titre: "Pact – Documentation"
    url: https://docs.pact.io/
defis:
  - affirmation: "Avec un test de contrat, le fournisseur se vérifie sans démarrer le consommateur."
    reponse: vrai
    explication: "Le contrat le représente."
    phrase: "Chaque côté tourne sans l'autre."
  - affirmation: "Un test de contrat rend inutile tout test de bout en bout."
    reponse: faux
    explication: "Il ne couvre que les échanges."
    phrase: "Croire que le contrat remplace tous les tests de bout en bout."
---

## Définition

Un **test de contrat** vérifie que **le fournisseur d'une API respecte ce que le consommateur attend**. Chaque côté se teste seul, à partir du même contrat.

## Analogie

Une prise et sa fiche : la norme permet de les fabriquer séparément.

## En pratique

```json
{
  "consumer": { "name": "boutique-web" },
  "provider": { "name": "catalogue" },
  "interactions": [{
    "description": "lire le produit 7",
    "request": { "method": "GET", "path": "/produits/7" },
    "response": { "status": 200, "body": { "id": 7, "nom": "Clavier" } }
  }]
}
```

## Pièges courants

- Exiger des valeurs exactes là où seul le format compte.
- Croire que le contrat remplace tous les tests de bout en bout.

## À retenir

- Vérifier l'accord entre deux services.
- Chaque côté tourne sans l'autre.
