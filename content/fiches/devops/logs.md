---
mot: LOGS
titre: "docker logs"
niveau: 2
voir_aussi: [CERT, STATEFUL, INJECT]
docs:
  - titre: "Docker Docs – docker logs"
    url: https://docs.docker.com/reference/cli/docker/container/logs/
defis:
  - affirmation: "`docker logs` montre les sorties standard."
    reponse: vrai
    explication: "**docker logs** affiche ce que le conteneur a écrit sur ses sorties standard."
    phrase: "Sorties du conteneur."
  - affirmation: "`docker logs` affiche tout fichier écrit dans le conteneur."
    reponse: faux
    explication: "Sans limite de taille, les logs remplissent le disque."
    phrase: "Un fichier écrit dans le conteneur n'apparaît pas ici."
---

## Définition

**docker logs** affiche ce que le conteneur a écrit sur ses sorties standard.

## Analogie

Lire le journal de bord.

## En pratique

```bash
docker logs -f --tail 100 web
```

## Pièges courants

- Un fichier écrit dans le conteneur n'apparaît pas ici.
- Sans limite de taille, les logs remplissent le disque.

## À retenir

- Sorties du conteneur.
- `-f` pour suivre.
