---
mot: UBUNTU
titre: Ubuntu (ubuntu-latest)
niveau: 1
voir_aussi: [RUNSON, RUNNER, JOB]
docs:
  - titre: GitHub Docs – GitHub-hosted runners
    url: https://docs.github.com/en/actions/using-github-hosted-runners/using-github-hosted-runners/about-github-hosted-runners
defis:
  - affirmation: "`ubuntu-latest` désigne toujours la même version d'Ubuntu."
    reponse: faux
    explication: "Elle change quand GitHub passe à la suivante."
    phrase: "Croire que `ubuntu-latest` ne bouge jamais : un jour, il passe à la version suivante."
  - affirmation: "Les machines Linux coûtent moins de minutes que Windows ou macOS."
    reponse: vrai
    explication: "C'est le choix par défaut."
    phrase: "Les machines Linux coûtent moins de minutes que Windows ou macOS."
---

## Définition

**Ubuntu** est la distribution Linux des machines fournies par GitHub. `ubuntu-latest` désigne la version la plus récente qu'ils proposent ; `ubuntu-24.04` fige une version précise.

## Analogie

Prendre « le modèle de l'année » chez un loueur : il change chaque année.

## En pratique

```bash
# dans une étape run:
cat /etc/os-release      # affiche la version d'Ubuntu
sudo apt-get install -y jq
```

## Pièges courants

- Croire que `ubuntu-latest` ne bouge jamais : un jour, il passe à la version suivante.
- Supposer qu'un outil est installé sans le vérifier.

## À retenir

- `ubuntu-24.04` fige la version, `ubuntu-latest` la suit.
- Les machines Linux coûtent moins de minutes que Windows ou macOS.
