---
mot: "SERVICE"
titre: "Conteneur de service"
niveau: 3
voir_aussi: [PORTS, DIND]
docs:
  - titre: "Documentation GitHub – Conteneur de service"
    url: https://docs.github.com/en/actions/use-cases-and-examples/using-containerized-services/about-service-containers
defis:
  - affirmation: "Un service reste actif entre deux workflows."
    reponse: faux
    explication: "Il est détruit à la fin du job."
    phrase: "Ne pas attendre que le service soit prêt."
  - affirmation: "On le joint par son nom ou son port."
    reponse: vrai
    explication: "Il vit le temps du job."
    phrase: "Il vit le temps du job."
---

## Définition

Un **service** est un **conteneur annexe**, comme une base, lancé pour un job.

## Analogie

Le groupe électrogène branché le temps du chantier.

## En pratique

```bash
cat .github/workflows/ci.yml
```

## Pièges courants

- Ne pas attendre que le service soit prêt.
- Viser `localhost` depuis un job en conteneur.

## À retenir

- Il vit le temps du job.
- Un contrôle de santé évite les courses.
