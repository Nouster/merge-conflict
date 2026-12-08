---
mot: REGISTER
titre: Register
niveau: 2
voir_aussi: [TACHE, BOUCLE, SHELL]
docs:
  - titre: Documentation d'Ansible – Les conditions et register
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_conditionals.html
defis:
  - affirmation: "`register` affiche le résultat de la tâche dans le terminal."
    reponse: faux
    explication: "Il le stocke dans une variable ; c'est `debug` qui l'affiche."
    phrase: "Garde le résultat d'une tâche dans une variable."
  - affirmation: "La variable enregistrée est un dictionnaire : `stdout`, `rc`, `changed`…"
    reponse: vrai
    explication: "Pas seulement du texte."
    phrase: "Un dictionnaire : `stdout`, `rc`, `changed`."
---

## Définition

**`register`** garde le **résultat d'une tâche** dans une variable : sortie, code retour, état `changed`. On s'en sert ensuite dans un `when:` ou un `debug`, pour réagir à ce qui vient de se passer.

## Analogie

Noter le résultat d'une mesure sur un papier pour s'y reporter plus tard dans la recette.

## En pratique

```yaml
- name: Lire la version
  ansible.builtin.command: nginx -v
  register: resultat
  changed_when: false
- name: L'afficher
  ansible.builtin.debug:
    msg: "{{ resultat.stderr }}"
```

## Pièges courants

- Chercher la sortie dans `resultat` directement : c'est un dictionnaire, la sortie est dans `resultat.stdout`.
- Lire `stdout` d'une tâche sautée : elle enregistre un résultat `skipped`, sans sortie.

## À retenir

- Garde le résultat d'une tâche dans une variable.
- Un dictionnaire : `stdout`, `rc`, `changed`.
- Pratique avec `when`.
