---
mot: LOOP
titre: "loop"
niveau: 1
voir_aussi: [ITEM, BOUCLE, WHEN]
docs:
  - titre: Documentation d'Ansible – Boucles
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_loops.html
defis:
  - affirmation: "Dans une boucle, l'élément courant s'appelle `element`."
    reponse: faux
    explication: "Par défaut, il s'appelle `item`."
    phrase: "Chercher un autre nom : l'élément courant est `item`."
  - affirmation: "`loop` répète la tâche pour chaque élément de la liste."
    reponse: vrai
    explication: "Un passage par élément."
    phrase: "Un passage par élément."
---

## Définition

**`loop`** **répète une tâche** sur chaque élément d'une liste, disponible dans la variable `item`.

## Analogie

Coller un timbre sur chaque enveloppe de la pile : un seul geste décrit, répété.

## En pratique

```yaml
- name: créer les comptes
  ansible.builtin.user:
    name: "{{ item }}"   # élément courant
  loop: [ada, linus]
```

## Pièges courants

- Chercher un autre nom : l'élément courant est `item`.
- Boucler sur `apt` : passer la liste à `name` suffit.

## À retenir

- `loop` + `item`.
- Un passage par élément.
