---
mot: NAME
titre: "Clé name"
niveau: 2
voir_aussi: [TACHE, PLAYBOOK, TAGS]
docs:
  - titre: "Ansible – introduction aux playbooks"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html
defis:
  - affirmation: "Une tâche sans `name` ne s'exécute pas."
    reponse: faux
    explication: "La clé est facultative."
    phrase: "Le confondre avec le `name` d'un module, qui désigne par exemple un paquet."
  - affirmation: "Le `name` d'une tâche s'affiche pendant l'exécution."
    reponse: vrai
    explication: "Il aide à suivre et à déboguer."
    phrase: "Il s'affiche à l'exécution."
---

## Définition

La clé **`name`** donne un **libellé lisible** à un play ou à une tâche. Il apparaît dans la sortie.

## Analogie

Le titre d'une étape dans une recette : on sait où l'on en est.

## En pratique

```yaml
- name: Configurer le web        # libellé du play
  hosts: web
  tasks:
    - name: Vérifier la connexion
      ansible.builtin.ping:
```

## Pièges courants

- Le confondre avec le `name` d'un module, qui désigne par exemple un paquet.
- Écrire des libellés vagues comme « tâche 1 ».

## À retenir

- Facultatif mais utile.
- Il s'affiche à l'exécution.
