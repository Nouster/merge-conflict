---
mot: BACKPORT
titre: Backport
niveau: 2
voir_aussi: [HOTFIX, RELEASE, TAG, MAIN]
docs:
  - titre: Documentation Git – git cherry-pick
    url: https://git-scm.com/docs/git-cherry-pick
defis:
  - affirmation: "Un backport reprend une nouveauté dans une ancienne version."
    reponse: faux
    explication: "Il reprend un correctif, pas une nouveauté."
    phrase: "Reporter une nouveauté : l'ancienne version change de comportement."
  - affirmation: "On fait un backport avec `git cherry-pick`."
    reponse: vrai
    explication: "On copie les commits du correctif sur l'ancienne branche."
    phrase: "Correctif récent, version ancienne."
---

## Définition

Un **backport** est le fait de **reporter un correctif récent vers une ancienne version** encore maintenue. On copie les commits avec `git cherry-pick` sur la branche de cette version.

## Analogie

Un rappel de sécurité qui concerne aussi les modèles plus anciens de la même voiture.

## En pratique

```bash
git switch release/1.2
git cherry-pick 4f2a9bc          # reprend le correctif fait sur main
git tag v1.2.5
```

## Pièges courants

- Reporter une nouveauté : l'ancienne version change de comportement.
- Oublier de tagger la version corrigée : personne ne peut la déployer.

## À retenir

- Correctif récent, version ancienne.
- `cherry-pick` fait le travail.
