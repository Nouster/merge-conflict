---
mot: SITE
titre: site.yml
niveau: 1
voir_aussi: [PLAYBOOK, ROLE, INCLUDE]
docs:
  - titre: Documentation d'Ansible – Exemple d'organisation
    url: https://docs.ansible.com/ansible/latest/tips_tricks/sample_setup.html
defis:
  - affirmation: "Ansible exécute automatiquement `site.yml` quand on lance `ansible-playbook` sans argument."
    reponse: faux
    explication: "Il faut toujours nommer le playbook à lancer."
    phrase: "Croire que `site.yml` est lancé tout seul : on doit le passer à `ansible-playbook`."
  - affirmation: "Par convention, `site.yml` importe les playbooks de chaque partie de l'infrastructure."
    reponse: vrai
    explication: "Il sert de point d'entrée unique."
    phrase: "`site.yml` est le point d'entrée, par convention."
---

## Définition

**`site.yml`** est, **par convention**, le **playbook principal** d'un projet : il importe les autres pour déployer toute l'infrastructure d'une seule commande.

## Analogie

Le sommaire d'un classeur : il ne détaille rien, il renvoie à chaque chapitre dans l'ordre.

## En pratique

```yaml
# site.yml : importe les playbooks de chaque partie
- import_playbook: webservers.yml
- import_playbook: dbservers.yml
```

## Pièges courants

- Croire que `site.yml` est lancé tout seul : on doit le passer à `ansible-playbook`.
- Y entasser toutes les tâches au lieu de les ranger dans des rôles.

## À retenir

- `site.yml` est le point d'entrée, par convention.
- Une commande : `ansible-playbook site.yml`.
