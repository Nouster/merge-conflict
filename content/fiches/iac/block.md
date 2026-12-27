---
mot: BLOCK
titre: "Block"
niveau: 3
voir_aussi: [RESCUE, TACHE, WHEN]
docs:
  - titre: "Ansible – Les blocks"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_blocks.html
defis:
  - affirmation: "On peut ajouter `loop` directement sur un block."
    reponse: faux
    explication: "Les boucles ne s'appliquent pas à un block."
    phrase: "Vouloir boucler sur un block : il faut un `include_tasks`."
  - affirmation: "La section `always` d'un block s'exécute même après un échec."
    reponse: vrai
    explication: "Elle sert au nettoyage."
    phrase: "`always` s'exécute dans tous les cas."
---

## Définition

Un **block** **regroupe des tâches** pour leur appliquer les mêmes réglages et gérer les erreurs avec `rescue` et `always`.

## Analogie

Une recette avec un plan B si le plat brûle, et la vaisselle à faire dans tous les cas.

## En pratique

```yaml
- block: # essai
    - command: /opt/deploy.sh
  rescue:
    - command: /opt/rollback.sh
  always:
    - debug:
        msg: "Terminé"
```

## Pièges courants

- Vouloir boucler sur un block : il faut un `include_tasks`.
- Croire que `rescue` s'exécute quand tout va bien.

## À retenir

- `always` s'exécute dans tous les cas.
- `rescue` rattrape, `always` conclut.
