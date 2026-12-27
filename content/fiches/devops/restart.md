---
mot: RESTART
titre: "Redémarrage"
niveau: 2
voir_aussi: [HEALTHCHECK, DOCKER]
docs:
  - titre: Docker Docs – Start containers automatically
    url: https://docs.docker.com/engine/containers/start-containers-automatically/
defis:
  - affirmation: "Par défaut, Docker relance un conteneur qui plante."
    reponse: faux
    explication: "La politique par défaut est `no`."
    phrase: "La politique par défaut est `no` : rien n'est relancé."
  - affirmation: "`unless-stopped` relance sauf si on l'a arrêté soi-même."
    reponse: vrai
    explication: "Même après un redémarrage de la machine."
    phrase: "`unless-stopped` relance sauf si on l'a arrêté soi-même."
---

## Définition

**Restart** arrête puis relance un service : `systemctl restart`, `kubectl rollout restart`. La **politique de redémarrage** de Docker (`--restart`) dit quand relancer un conteneur arrêté : `no` (défaut), `on-failure`, `always` ou `unless-stopped`.

## Analogie

Une veilleuse qui se rallume toute seule après une coupure de courant.

## En pratique

```bash
docker run -d --restart unless-stopped --name boutique boutique:1.4.0
```

## Pièges courants

- Croire que relancer suffit : un conteneur qui replante en boucle cache un vrai bug.
- Utiliser `always` pour un script qui doit s'arrêter une fois fini.

## À retenir

- La politique par défaut est `no` : rien n'est relancé.
- `unless-stopped` relance sauf si on l'a arrêté soi-même.
