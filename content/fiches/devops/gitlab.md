---
mot: GITLAB
titre: "GitLab"
niveau: 1
voir_aussi: [PIPELINE, SHELL, TEST]
docs:
  - titre: "GitLab Docs – GitLab"
    url: https://docs.gitlab.com/ci/
defis:
  - affirmation: "GitLab décrit sa CI dans `.gitlab-ci.yml`."
    reponse: vrai
    explication: "Il peut s'installer chez soi."
    phrase: "CI intégrée."
  - affirmation: "Un workflow GitHub Actions fonctionne tel quel dans GitLab CI."
    reponse: faux
    explication: "Sans runner disponible, les jobs restent en attente."
    phrase: "La syntaxe d'Actions ne marche pas dans GitLab CI : ce sont deux formats."
---

## Définition

**GitLab** héberge des dépôts et intègre sa CI/CD, décrite dans `.gitlab-ci.yml`. Il peut s'installer chez soi.

## Analogie

Un atelier clé en main avec sa chaîne de montage.

## En pratique

```yaml
test:
  script:
    - npm test   # job GitLab CI
```

## Pièges courants

- La syntaxe d'Actions ne marche pas dans GitLab CI : ce sont deux formats.
- Sans runner disponible, les jobs restent en attente.

## À retenir

- CI intégrée.
- Merge requests au lieu de pull requests.
