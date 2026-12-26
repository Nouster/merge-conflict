---
mot: PROD
titre: "Prod"
niveau: 1
voir_aussi: [BACKUP, HOST, PORT]
docs:
  - titre: "GitHub Docs – Prod"
    url: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments
defis:
  - affirmation: "On limite les accès à la production."
    reponse: vrai
    explication: "On y arrive après recette."
    phrase: "Vrais utilisateurs."
  - affirmation: "La production est un bon endroit pour essayer en premier."
    reponse: faux
    explication: "Un accès large en prod multiplie les accidents."
    phrase: "La prod n'est pas un terrain d'essai : les données y sont réelles."
---

## Définition

La **prod** est l'environnement des vrais utilisateurs. On y arrive après recette.

## Analogie

La salle ouverte au public.

## En pratique

```yaml
environment: production   # approbation possible
```

## Pièges courants

- La prod n'est pas un terrain d'essai : les données y sont réelles.
- Un accès large en prod multiplie les accidents.

## À retenir

- Vrais utilisateurs.
- Accès limité.
