---
mot: RECAP
titre: PLAY RECAP
niveau: 1
voir_aussi: [PLAYBOOK, CHANGED, IDEMPOTENCE]
docs:
  - titre: Documentation d'Ansible – Les playbooks
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html
defis:
  - affirmation: "Le PLAY RECAP s'affiche avant la première tâche."
    reponse: faux
    explication: "C'est un bilan : il arrive à la fin de l'exécution."
    phrase: "Chercher le bilan au début : il est tout en bas de la sortie."
  - affirmation: "Le PLAY RECAP compte les résultats pour chaque hôte."
    reponse: vrai
    explication: "On y lit ok, changed, unreachable, failed, etc."
    phrase: "Un coup d'œil au recap dit quel hôte a échoué."
---

## Définition

Le **PLAY RECAP** est le **bilan final** d'`ansible-playbook` : une ligne par hôte, avec le nombre de tâches `ok`, `changed`, `failed`…

## Analogie

Le tableau des scores affiché après le match.

## En pratique

```bash
ansible-playbook site.yml
# PLAY RECAP ****
# web1 : ok=4  changed=1  unreachable=0  failed=0
```

## Pièges courants

- Chercher le bilan au début : il est tout en bas de la sortie.
- Ignorer `unreachable` : l'hôte n'a même pas été configuré.

## À retenir

- Un coup d'œil au recap dit quel hôte a échoué.
- Vérifier `failed` et `unreachable`.
