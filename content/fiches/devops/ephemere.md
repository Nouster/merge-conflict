---
mot: EPHEMERE
titre: Conteneur éphémère
niveau: 2
voir_aussi: [CONTENEUR, VOLUME, SANSETAT]
docs:
  - titre: "Docker Docs – Dockerfile best practices : ephemeral containers"
    url: https://docs.docker.com/build/building/best-practices/#create-ephemeral-containers
defis:
  - affirmation: "Les fichiers écrits dans un conteneur survivent à sa suppression."
    reponse: faux
    explication: "Ils disparaissent avec lui."
    phrase: "Les fichiers écrits dans un conteneur disparaissent avec lui."
  - affirmation: "Un conteneur éphémère peut être remplacé à tout moment sans perte."
    reponse: vrai
    explication: "Les données sont ailleurs."
    phrase: "Un conteneur éphémère peut être remplacé à tout moment sans perte."
---

## Définition

Un conteneur est **éphémère** : on le crée, on le jette, on en recrée un. Tout ce qu'il a écrit hors d'un volume **disparaît** avec lui. On le conçoit pour être **remplaçable**.

## Analogie

Une chambre d'hôtel : on y dort une nuit, on ne range rien dans les tiroirs pour l'an prochain.

## En pratique

```bash
docker run --rm boutique:1.4.0 java -version   # --rm : supprimé à la sortie
```

## Pièges courants

- Corriger un conteneur à la main : la correction disparaît au prochain démarrage.
- Stocker des données hors d'un volume.

## À retenir

- Les fichiers écrits dans un conteneur disparaissent avec lui.
- Un conteneur éphémère peut être remplacé à tout moment sans perte.
