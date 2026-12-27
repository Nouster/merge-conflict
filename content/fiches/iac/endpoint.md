---
mot: ENDPOINT
titre: "Endpoint"
niveau: 3
voir_aussi: [PROVIDER, CLOUD]
docs:
  - titre: "AWS – Points de terminaison des services"
    url: https://docs.aws.amazon.com/general/latest/gr/rande.html
defis:
  - affirmation: "Un service cloud a forcément la même adresse dans toutes les régions."
    reponse: faux
    explication: "Beaucoup ont une adresse par région."
    phrase: "Viser l'adresse d'une autre région : les ressources semblent avoir disparu."
  - affirmation: "Un endpoint est l'adresse à laquelle un service répond."
    reponse: vrai
    explication: "Les clients y envoient leurs requêtes."
    phrase: "Endpoint : l'adresse où joindre un service."
---

## Définition

Un **endpoint** est l'**adresse** à laquelle un service répond. Les outils et les programmes y envoient leurs requêtes.

## Analogie

Le guichet d'une administration : pour être servi, il faut se présenter à la bonne porte.

## En pratique

```bash
aws s3 ls --endpoint-url https://s3.eu-west-3.amazonaws.com
```

## Pièges courants

- Viser l'adresse d'une autre région : les ressources semblent avoir disparu.
- L'écrire en dur dans le code : le changement d'environnement devient pénible.

## À retenir

- Endpoint : l'adresse où joindre un service.
- Il est souvent propre à une région.
