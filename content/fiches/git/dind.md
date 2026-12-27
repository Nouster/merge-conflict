---
mot: "DIND"
titre: "Docker in Docker"
niveau: 3
voir_aussi: [SERVICE, DAST]
docs:
  - titre: "Documentation GitLab – Docker in Docker"
    url: https://docs.gitlab.com/ci/docker/using_docker_build/
defis:
  - affirmation: "dind fonctionne sans aucun privilège particulier."
    reponse: faux
    explication: "Il en exige souvent."
    phrase: "Activer le mode privilégié sans en mesurer le risque."
  - affirmation: "Des outils sans démon existent."
    reponse: vrai
    explication: "Il demande des privilèges."
    phrase: "Il demande des privilèges."
---

## Définition

**dind** lance un **démon Docker dans un conteneur** pour construire des images en CI.

## Analogie

Un atelier monté dans l'atelier.

## En pratique

```bash
cat .gitlab-ci.yml
```

## Pièges courants

- Activer le mode privilégié sans en mesurer le risque.
- Perdre le cache à chaque job.

## À retenir

- Il demande des privilèges.
- Il se déclare comme service.
