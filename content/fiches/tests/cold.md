---
mot: COLD
titre: "Démarrage à froid"
niveau: 3
voir_aussi: [WARMUP, LATENCY, STARTUP, HOT]
docs:
  - titre: "AWS Lambda – Execution environment"
    url: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
defis:
  - affirmation: "La JVM devient plus rapide après les premiers appels."
    reponse: vrai
    explication: "Le code chaud est compilé."
    phrase: "La JVM accélère après les premiers appels."
  - affirmation: "Mélanger froid et chaud donne une moyenne fiable."
    reponse: faux
    explication: "Ce sont deux comportements distincts."
    phrase: "Mélanger dans une même moyenne les mesures à froid et à chaud."
---

## Définition

**cold** qualifie un **système pas encore chauffé** : processus à lancer, caches vides, code non compilé. Les premières mesures sont alors bien plus lentes que les suivantes.

## Analogie

Un moteur au petit matin : les premiers kilomètres ne disent rien de sa vitesse.

## En pratique

```bash
# mesures après trois exécutions d'échauffement, non comptées
hyperfine --warmup 3 'node build.js'
# vide un cache avant chaque mesure, pour mesurer à froid
hyperfine --prepare 'rm -rf .cache' 'node build.js'
```

## Pièges courants

- Mélanger dans une même moyenne les mesures à froid et à chaud.
- Ignorer le démarrage à froid alors que les utilisateurs le subissent.

## À retenir

- Décider si l'on mesure à froid ou à chaud.
- La JVM accélère après les premiers appels.
