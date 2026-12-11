---
mot: VERSION
titre: Version
niveau: 1
voir_aussi: [RELEASE, BUILD, ARTEFACT]
docs:
  - titre: Gestion sémantique de version (SemVer)
    url: https://semver.org/lang/fr/
defis:
  - affirmation: "Un numéro de version publié ne change plus jamais."
    reponse: vrai
    explication: "On ne republie pas le même numéro."
    phrase: "Un numéro publié ne change plus jamais."
  - affirmation: "On peut déployer une version `-SNAPSHOT` en production."
    reponse: faux
    explication: "C'est une version en cours, à éviter en prod."
    phrase: "Déployer en production une version `-SNAPSHOT`."
---

## Définition

Une **version** identifie une livraison. Avec le **versionnage sémantique** (`MAJEUR.MINEUR.CORRECTIF`) : on augmente le **majeur** quand la compatibilité est rompue, le **mineur** pour une fonctionnalité compatible, le **correctif** pour une correction. Chez Maven, `-SNAPSHOT` désigne une version en cours de développement.

## Analogie

Les éditions d'un livre : une coquille corrigée (correctif), un chapitre ajouté (mineur), ou une réécriture complète (majeur).

## En pratique

```bash
git tag -a v2.4.1 -m "Correctif : arrondi des prix"
mvn versions:set -DnewVersion=2.5.0-SNAPSHOT
git describe --tags      # v2.4.1-3-ga1b2c3d : 3 commits après la version
```

## Pièges courants

- Changer l'API sans augmenter le numéro majeur : les utilisateurs cassent sans prévenir.
- Republier un numéro de version avec un contenu différent.
- Déployer en production une version `-SNAPSHOT`.

## À retenir

- MAJEUR.MINEUR.CORRECTIF.
- Un numéro publié ne change plus jamais.
- Lié à un tag Git.
