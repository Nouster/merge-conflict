---
mot: SEMVER
titre: Versionnage sémantique
niveau: 2
voir_aussi: [TAG, RELEASE, CHANGELOG, HOTFIX]
docs:
  - titre: Semantic Versioning
    url: https://semver.org/lang/fr/
defis:
  - affirmation: "Passer de `1.9.3` à `1.10.0` est une rupture de compatibilité."
    reponse: faux
    explication: "Une rupture fait passer au numéro majeur : `2.0.0`."
    phrase: "Incrémenter le mineur pour une rupture : ceux qui dépendent de ton code cassent sans prévenir."
  - affirmation: "Un correctif de bug fait passer de `1.4.0` à `1.4.1`."
    reponse: vrai
    explication: "C'est le troisième chiffre."
    phrase: "Rupture = majeur."
---

## Définition

Le **versionnage sémantique** (*SemVer*) numérote **`MAJEUR.MINEUR.CORRECTIF`** : le **majeur** pour une rupture, le **mineur** pour une nouveauté compatible, le **correctif** pour un bug.

## Analogie

Le numéro d'édition d'un livre : une nouvelle édition de fond, un chapitre ajouté, une coquille corrigée.

## En pratique

```bash
git tag -a v2.0.0 -m "Rupture : l'API change"
git tag -a v1.5.0 -m "Nouveauté compatible"
git tag -a v1.4.1 -m "Correction d'un bug"
```

## Pièges courants

- Incrémenter le mineur pour une rupture : ceux qui dépendent de ton code cassent sans prévenir.
- Réutiliser un numéro : le même `1.4.0` ne désigne plus le même code.

## À retenir

- MAJEUR.MINEUR.CORRECTIF.
- Rupture = majeur.
