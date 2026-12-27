---
mot: OUTPUT
titre: "Sortie d'étape"
niveau: 1
voir_aussi: [BRANCH, DEPLOY, JOB]
docs:
  - titre: "GitHub Docs – Sortie d'étape"
    url: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/pass-job-outputs
defis:
  - affirmation: "Une sortie d'étape se lit grâce à son `id`."
    reponse: vrai
    explication: "On la nomme et on la lit par son `id`."
    phrase: "Valeur transmise."
  - affirmation: "Une variable définie dans un `run` survit à l'étape."
    reponse: faux
    explication: "Sans `id`, la valeur est introuvable."
    phrase: "Une variable d'un `run` ne survit pas à l'étape : il faut l'écrire dans la sortie."
---

## Définition

Une **sortie** est une valeur publiée par une étape pour les suivantes. On la nomme et on la lit par son `id`.

## Analogie

Le résultat noté sur le bon pour le poste suivant.

## En pratique

```yaml
- id: meta
  run: echo "tag=1.4" >> "$GITHUB_OUTPUT"
```

## Pièges courants

- Une variable d'un `run` ne survit pas à l'étape : il faut l'écrire dans la sortie.
- Sans `id`, la valeur est introuvable.

## À retenir

- Valeur transmise.
- Lue avec `steps.<id>.outputs`.
