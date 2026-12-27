---
mot: GIT
titre: "Le module git"
niveau: 1
voir_aussi: [COPY, SSH, VERSIONNER]
docs:
  - titre: "Ansible – Module git"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/git_module.html
defis:
  - affirmation: "Le module `git` fonctionne sans que Git soit installé sur la cible."
    reponse: faux
    explication: "Le programme `git` doit être présent sur la machine gérée."
    phrase: "Oublier d'installer Git sur la cible avant d'utiliser le module."
  - affirmation: "Le paramètre `version` choisit une branche, une étiquette ou un commit."
    reponse: vrai
    explication: "On fige ainsi le code déployé."
    phrase: "`version` fixe ce qui est récupéré."
---

## Définition

Le module **git** **récupère un dépôt** sur la machine gérée. Il permet de déployer une version précise.

## Analogie

Envoyer quelqu'un chercher la bonne édition d'un livre à la bibliothèque.

## En pratique

```yaml
- ansible.builtin.git:
    repo: https://example.com/app.git
    dest: /opt/app
    version: v1.2.0 # version figée
```

## Pièges courants

- Oublier d'installer Git sur la cible avant d'utiliser le module.
- Suivre une branche mouvante en production.

## À retenir

- `version` fixe ce qui est récupéré.
- Fixer `version`.
