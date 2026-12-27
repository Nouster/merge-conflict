---
mot: SEGREGATE
titre: Cloisonnement
niveau: 2
voir_aussi: [ISOLATE, TENANT, LEAST]
docs:
  - titre: OWASP – Network Segmentation
    url: https://cheatsheetseries.owasp.org/cheatsheets/Network_Segmentation_Cheat_Sheet.html
defis:
  - affirmation: "Cloisonner empêche toute intrusion."
    reponse: faux
    explication: "Cela limite surtout sa propagation."
    phrase: "Le cloisonnement réduit les dégâts."
  - affirmation: "Séparer la base de données du réseau public est un cloisonnement."
    reponse: vrai
    explication: "Elle n'est joignable que par l'application."
    phrase: "La base reste dans une zone isolée."
---

## Définition

**Cloisonner** (segregate), c'est **séparer données, droits et réseaux** pour qu'une brèche dans une partie ne donne pas accès au reste.

## Analogie

Les compartiments étanches d'un navire : une voie d'eau reste dans son compartiment.

## En pratique

```yaml
services:
  app:
    networks: [public, prive]
  db:
    networks: [prive]        # inaccessible depuis le réseau public
networks:
  public: {}
  prive:
    internal: true
```

## Pièges courants

- Un compte unique partagé par tous les services.
- Des zones séparées mais toutes les règles ouvertes entre elles.

## À retenir

- Le cloisonnement réduit les dégâts.
- La base reste dans une zone isolée.
- Limiter la propagation.
- Séparer réseaux, comptes et données.
