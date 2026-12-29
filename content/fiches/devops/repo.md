---
mot: REPO
titre: REPO
niveau: 1
voir_aussi: []
docs:
- titre: docs.github.com
  url: https://docs.github.com/en/repositories
defis:
- affirmation: Code et historique.
  reponse: vrai
  explication: Un repo (dépôt) contient les fichiers d'un projet et tout leur historique.
  phrase: Code et historique.
- affirmation: 'Bonne idée : y ranger des secrets.'
  reponse: faux
  explication: Les supprimer ensuite ne les efface pas de l'historique.
  phrase: 'Y ranger des secrets : les supprimer ensuite ne les efface pas de l''historique.'
---

## Définition

Un **repo** (dépôt) contient les fichiers d'un projet et tout leur historique. C'est le point de départ du pipeline.

## Analogie

Un classeur qui garde aussi toutes les anciennes pages.

## En pratique

```bash
git clone https://example.com/app.git # copie tout le dépôt
```

## Pièges courants

- Y ranger des secrets : les supprimer ensuite ne les efface pas de l'historique.
- Y versionner les fichiers générés : ils gonflent le dépôt et créent des conflits.

## À retenir

- Code et historique.
- Jamais de secrets.
