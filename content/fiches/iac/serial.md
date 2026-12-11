---
mot: SERIAL
titre: Serial
niveau: 3
voir_aussi: [PLAYBOOK, DELEGATE, HOTE]
docs:
  - titre: Documentation d'Ansible – Stratégies de déploiement
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_strategies.html
defis:
  - affirmation: "`serial` lance les tâches en parallèle sur toutes les machines."
    reponse: faux
    explication: "Au contraire, il limite à un lot de machines à la fois."
    phrase: "Oublier `serial` : toutes les machines sont mises à jour en même temps, et une erreur les touche toutes."
  - affirmation: "`serial` accepte aussi un pourcentage de machines."
    reponse: vrai
    explication: "Par exemple `serial: 25%`."
    phrase: "Accepte aussi un pourcentage : `serial: 25%`."
---

## Définition

**`serial`** découpe un play en **lots de machines** : on met à jour deux serveurs, puis les deux suivants. Si un lot échoue, les autres restent intacts : c'est la base d'une **mise à jour progressive**.

## Analogie

Repeindre un immeuble étage par étage : si la peinture est mauvaise, on s'en aperçoit avant d'avoir tout fait.

## En pratique

```yaml
- hosts: web
  serial: 2
  max_fail_percentage: 30
  tasks:
    - name: Mettre à jour nginx
      ansible.builtin.apt:
        name: nginx
        state: latest
```

## Pièges courants

- Oublier `serial` : toutes les machines sont mises à jour en même temps, et une erreur les touche toutes.
- Fixer un lot trop petit : une machine à la fois sur 200 serveurs fait un déploiement très long.

## À retenir

- Déploie par lots : `serial: 2`.
- Un lot qui échoue protège les suivants.
- Accepte aussi un pourcentage : `serial: 25%`.
