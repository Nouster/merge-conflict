---
mot: DEFAULT
titre: "Valeur par défaut"
niveau: 3
voir_aussi: [YAML, COMMENT, HOSTED]
docs:
  - titre: "Manuel GNU – Valeur par défaut"
    url: https://www.gnu.org/software/bash/manual/
defis:
  - affirmation: "Une valeur par défaut s'applique faute de précision."
    reponse: vrai
    explication: "Une valeur **par défaut** s'applique quand rien n'est précisé."
    phrase: "Appliqué faute de choix."
  - affirmation: "Une valeur par défaut est toujours sûre."
    reponse: faux
    explication: "Un défaut différent entre environnements surprend."
    phrase: "Un défaut n'est pas forcément sûr : il faut le connaître."
---

## Définition

Une valeur **par défaut** s'applique quand rien n'est précisé.

## Analogie

Le réglage d'usine.

## En pratique

```bash
echo "${TAG:-latest}"   # latest si TAG est vide
```

## Pièges courants

- Un défaut n'est pas forcément sûr : il faut le connaître.
- Un défaut différent entre environnements surprend.

## À retenir

- Appliqué faute de choix.
- À vérifier.
