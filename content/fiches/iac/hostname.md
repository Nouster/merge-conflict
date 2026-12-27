---
mot: HOSTNAME
titre: "Module hostname"
niveau: 1
voir_aussi: [HOSTS, FACTS]
docs:
  - titre: "Documentation d'Ansible – Module hostname"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/hostname_module.html
defis:
  - affirmation: "Le module `hostname` met aussi à jour `/etc/hosts`."
    reponse: faux
    explication: "Il change seulement le nom de la machine."
    phrase: "Croire que `hostname` met à jour `/etc/hosts` : il faut une autre tâche."
  - affirmation: "`hostname` fixe le nom de la machine gérée."
    reponse: vrai
    explication: "Le paramètre `name` donne le nouveau nom."
    phrase: "Le module `hostname` fixe le nom d'une machine."
---

## Définition

Le module **`hostname`** **fixe le nom d'une machine**. Il ne touche pas à la résolution des noms.

## Analogie

Changer la plaque sur une porte, sans mettre à jour l'annuaire.

## En pratique

```yaml
- name: Nommer la machine
  ansible.builtin.hostname:
    name: web1
```

## Pièges courants

- Croire que `hostname` met à jour `/etc/hosts` : il faut une autre tâche.
- Confondre le nom dans l'inventaire avec le nom de la machine.

## À retenir

- Le module `hostname` fixe le nom d'une machine.
- `/etc/hosts` se gère à part.
