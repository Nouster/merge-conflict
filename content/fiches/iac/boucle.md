---
mot: BOUCLE
titre: Boucle
niveau: 2
voir_aussi: [TACHE, MODULE, REGISTER]
docs:
  - titre: Documentation d'Ansible – Les boucles
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_loops.html
defis:
  - affirmation: "Avec `loop`, la valeur courante se nomme `value`."
    reponse: faux
    explication: "Elle se nomme `item`."
    phrase: "Oublier que la valeur courante se nomme `item` : écrire `value` ou `i` donne une variable inconnue."
  - affirmation: "`loop` a remplacé les anciennes formes comme `with_items`."
    reponse: vrai
    explication: "Elles sont encore acceptées."
    phrase: "`with_items` est l'ancienne forme."
---

## Définition

Une **boucle** répète une tâche pour **chaque élément d'une liste** : on écrit la tâche une fois, avec `loop:` et la valeur courante `{{ item }}`. Plus court que dix tâches presque identiques.

## Analogie

Une liste de courses : on applique le même geste, « mettre dans le panier », à chaque ligne.

## En pratique

```yaml
- name: Installer plusieurs paquets
  ansible.builtin.apt:
    name: "{{ item }}"
    state: present
  loop:
    - git
    - curl
    - vim
```

## Pièges courants

- Oublier que la valeur courante se nomme `item` : écrire `value` ou `i` donne une variable inconnue.
- Boucler sur `apt` un paquet à la fois : `name` accepte déjà une liste, et c'est plus rapide.

## À retenir

- `loop` + `{{ item }}`.
- Une seule tâche pour plusieurs éléments.
- `with_items` est l'ancienne forme.
