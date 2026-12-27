---
mot: MODEL
titre: Modèle de données
niveau: 2
voir_aussi: [SERVERS, FORMAT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/JSON
defis:
  - reponse: vrai
    affirmation: "Un modèle décrit les champs et les types d'un objet échangé."
    explication: "C'est la description, pas une donnée réelle."
    phrase: "Un modèle décrit les champs et les types d'un objet échangé."
  - reponse: faux
    affirmation: "Un modèle contient les données réelles envoyées par chaque client."
    explication: "Il décrit la forme des données, sans les contenir."
    phrase: "Un modèle décrit la forme des données, pas leur contenu réel."
---

## Définition

Un **modèle** est la description réutilisable d'un objet échangé avec l'API, avec ses champs et leurs types. Dans OpenAPI, on parle de schéma.

## Analogie

C'est le formulaire vierge : il indique quels champs remplir et dans quel format.

## En pratique

```json
{
  "Produit": {
    "type": "object",
    "properties": { "nom": { "type": "string" } }
  }
}
```

## Pièges courants

- Un modèle décrit la forme des données, pas leur contenu réel.
- Modifier un modèle partagé peut casser tous les clients qui l'utilisent.

## À retenir

- Un modèle décrit les champs et les types d'un objet échangé.
- Dans OpenAPI, un modèle s'appelle un schéma.
