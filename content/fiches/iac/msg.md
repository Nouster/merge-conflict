---
mot: MSG
titre: "Le paramètre msg"
niveau: 1
voir_aussi: [PLAYBOOK]
docs:
  - titre: "Ansible – Module debug"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/debug_module.html
defis:
  - affirmation: "On utilise `msg` et `var` ensemble dans la même tâche `debug`."
    reponse: faux
    explication: "Les deux paramètres s'excluent."
    phrase: "Mélanger `msg` et `var` : il faut choisir l'un des deux."
  - affirmation: "`msg` peut contenir une variable Jinja."
    reponse: vrai
    explication: "`{{ ... }}` est remplacé par la valeur à l'exécution."
    phrase: "`msg` accepte des variables."
---

## Définition

**msg** est le paramètre du module `debug` qui contient le **texte à afficher**. Il aide à comprendre ce que fait un playbook.

## Analogie

Un mot laissé sur le tableau pendant le travail, pour dire où l'on en est.

## En pratique

```yaml
- ansible.builtin.debug:
    msg: "Hôte : {{ inventory_hostname }}" # texte affiché
```

## Pièges courants

- Mélanger `msg` et `var` : il faut choisir l'un des deux.
- Oublier les guillemets autour d'un texte qui commence par `{{`.

## À retenir

- `msg` accepte des variables.
- Il accepte du Jinja.
