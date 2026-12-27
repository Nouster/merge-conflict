---
mot: BLUEGREEN
titre: Déploiement blue-green
niveau: 2
voir_aussi: [ORCHESTRATION, COLLABORATION, CONFIGURATION]
docs:
  - titre: Martin Fowler – BlueGreenDeployment
    url: https://martinfowler.com/bliki/BlueGreenDeployment.html
defis:
  - affirmation: "En blue-green, on met à jour les serveurs actifs un par un."
    reponse: faux
    explication: "On prépare l'autre environnement, puis on bascule tout."
    phrase: "On prépare l'autre environnement, puis on bascule tout le trafic."
  - affirmation: "Revenir en arrière consiste à rebasculer vers l'ancien environnement."
    reponse: vrai
    explication: "Il est encore là."
    phrase: "Revenir en arrière consiste à rebasculer vers l'ancien environnement."
---

## Définition

Le **déploiement blue-green** utilise **deux environnements identiques**. L'un sert le trafic (bleu), on installe la nouvelle version sur l'autre (vert), on la vérifie, puis on **bascule tout le trafic** d'un coup.

## Analogie

Deux scènes au théâtre : on monte le décor sur la seconde pendant que la première joue.

## En pratique

```bash
./deploy.sh vert 1.5.0 && ./test-fumee.sh vert
./bascule.sh vert            # le répartiteur envoie tout vers vert
```

## Pièges courants

- Oublier la base de données : les deux versions doivent la supporter.
- Éteindre l'ancien environnement trop vite.

## À retenir

- On prépare l'autre environnement, puis on bascule tout le trafic.
- Revenir en arrière consiste à rebasculer vers l'ancien environnement.
