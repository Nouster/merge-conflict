---
mot: FSMONITOR
titre: fsmonitor
niveau: 3
voir_aussi: [MONOREPO, SCALAR, STATUS, MAINTENANCE]
docs:
  - titre: Documentation Git – git fsmonitor--daemon
    url: https://git-scm.com/docs/git-fsmonitor--daemon
defis:
  - affirmation: "`git status` parcourt toujours tous les fichiers."
    reponse: faux
    explication: "Avec fsmonitor, Git sait quels fichiers ont changé, sans tout parcourir."
    phrase: "L'activer sur un système de fichiers réseau : la surveillance y est peu fiable."
  - affirmation: "On l'active avec `core.fsmonitor`."
    reponse: vrai
    explication: "Git peut utiliser un service natif ou Watchman."
    phrase: "`core.fsmonitor true`."
---

## Définition

**`fsmonitor`** est un **démon qui surveille le disque** : Git sait ainsi quels fichiers ont changé sans les **parcourir tous**. Sur un très gros dépôt, `git status` devient **beaucoup plus rapide**.

## Analogie

Un gardien qui signale les portes ouvertes, au lieu qu'on aille toutes les vérifier.

## En pratique

```bash
git config core.fsmonitor true       # utilise le démon intégré
git fsmonitor--daemon start
git status                           # plus rapide sur un gros dépôt
```

## Pièges courants

- L'activer sur un système de fichiers réseau : la surveillance y est peu fiable.
- L'oublier sur un monorepo : `status` met plusieurs secondes à répondre.

## À retenir

- Surveille le disque.
- `core.fsmonitor true`.
