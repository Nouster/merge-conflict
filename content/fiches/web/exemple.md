---
mot: EXEMPLE
titre: Exemple de requête
niveau: 2
voir_aussi: [DOCUMENTATION, OPENAPI, CURL]
docs:
  - titre: OpenAPI – Exemples
    url: https://learn.openapis.org/specification/docs.html
defis:
  - affirmation: "Un schéma complet rend les exemples inutiles."
    reponse: faux
    explication: "Les développeurs lisent d'abord l'exemple."
    phrase: "Les développeurs lisent l'exemple avant le schéma."
  - affirmation: "Un bon exemple se copie et marche tel quel."
    reponse: vrai
    explication: "Sans rien deviner."
    phrase: "Un bon exemple se copie et marche tel quel."
---

## Définition

Un **exemple** montre une requête et sa réponse **réelles**, prêtes à copier. C'est souvent la partie la plus lue d'une documentation : on part de l'exemple, on lit le schéma ensuite. OpenAPI permet d'en joindre à chaque adresse.

## Analogie

La photo du plat sur une recette : on comprend avant de lire les étapes.

## En pratique

```bash
curl https://api.exemple.fr/livres/42
# {"id": 42, "titre": "Dune", "pages": 412}
```

## Pièges courants

- Donner un exemple qui ne marche plus depuis le dernier changement.
- Mettre de vraies données personnelles dans les exemples.

## À retenir

- Les développeurs lisent l'exemple avant le schéma.
- Un bon exemple se copie et marche tel quel.
