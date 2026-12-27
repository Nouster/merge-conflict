---
mot: "PORTS"
titre: "Ports d'un service"
niveau: 2
voir_aussi: [PATHS, RUNS]
docs:
  - titre: "Documentation GitHub – Ports d'un service"
    url: https://docs.github.com/en/actions/use-cases-and-examples/using-containerized-services/about-service-containers
defis:
  - affirmation: "Un service publie tous ses ports d'office sur le runner."
    reponse: faux
    explication: "Il faut les déclarer."
    phrase: "Oublier de publier le port quand le job tourne hors conteneur."
  - affirmation: "Un job peut joindre une base par `localhost`."
    reponse: vrai
    explication: "L'écriture est `hôte:conteneur`."
    phrase: "L'écriture est `hôte:conteneur`."
---

## Définition

La clé **`ports`** **publie les ports** d'un conteneur de service pour qu'un job puisse le joindre.

## Analogie

Les prises d'un appareil, branchées vers l'extérieur.

## En pratique

```bash
grep -A2 "ports:" .github/workflows/ci.yml
```

## Pièges courants

- Oublier de publier le port quand le job tourne hors conteneur.
- Se tromper d'ordre entre port hôte et port conteneur.

## À retenir

- L'écriture est `hôte:conteneur`.
- La clé se place sous un service.
