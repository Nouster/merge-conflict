---
mot: "YML"
titre: "Extension .yml"
niveau: 2
voir_aussi: [YAML, ENV]
docs:
  - titre: "Documentation référence – Extension .yml"
    url: https://yaml.org/spec/1.2.2/
defis:
  - affirmation: "`.yml` et `.yaml` sont deux langages différents."
    reponse: faux
    explication: "C'est le même format."
    phrase: "Nommer `.gitlab-ci.yaml` sans régler le chemin."
  - affirmation: "GitHub accepte les deux extensions pour les workflows."
    reponse: vrai
    explication: "Workflows et pipelines s'écrivent ainsi."
    phrase: "Workflows et pipelines s'écrivent ainsi."
---

## Définition

**`.yml`** est l'extension courte des fichiers **YAML**.

## Analogie

Le diminutif d'un prénom.

## En pratique

```bash
ls .github/workflows/*.yml
cat .gitlab-ci.yml
```

## Pièges courants

- Nommer `.gitlab-ci.yaml` sans régler le chemin.
- Mélanger tabulations et espaces.

## À retenir

- Workflows et pipelines s'écrivent ainsi.
- GitLab attend `.gitlab-ci.yml` par défaut.
