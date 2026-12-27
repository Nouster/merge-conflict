---
mot: OUTPUTS
titre: "Sorties de job"
niveau: 2
voir_aussi: [SHADOW, AUDIT, SCAN]
docs:
  - titre: "GitHub Docs – Sorties de job"
    url: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/pass-job-outputs
defis:
  - affirmation: "Les outputs transmettent de petites valeurs entre jobs."
    reponse: vrai
    explication: "Les **outputs** d'un job sont de petites valeurs transmises aux jobs qui en dépendent."
    phrase: "Valeurs entre jobs."
  - affirmation: "Les outputs transmettent des dossiers entiers."
    reponse: faux
    explication: "Sans `needs`, les valeurs sont vides."
    phrase: "Un fichier ne passe pas par les outputs : il faut un artefact."
---

## Définition

Les **outputs** d'un job sont de petites valeurs transmises aux jobs qui en dépendent.

## Analogie

Un mot passé à l'équipe suivante.

## En pratique

```yaml
build:
  outputs:
    tag: ${{ steps.meta.outputs.tag }}
```

## Pièges courants

- Un fichier ne passe pas par les outputs : il faut un artefact.
- Sans `needs`, les valeurs sont vides.

## À retenir

- Valeurs entre jobs.
- Lues avec `needs`.
