---
mot: DEFINED
titre: "Test is defined"
niveau: 3
voir_aussi: [WHEN, JINJA]
docs:
  - titre: "Ansible – Tests"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_tests.html
defis:
  - affirmation: "`is defined` est faux pour une variable qui vaut une chaîne vide."
    reponse: faux
    explication: "La variable existe : le test est vrai."
    phrase: "Croire que ce test vérifie que la valeur n'est pas vide."
  - affirmation: "`is defined` évite une erreur sur une variable absente."
    reponse: vrai
    explication: "La condition écarte la tâche au lieu de la faire échouer."
    phrase: "Il teste l'existence avant l'usage."
---

## Définition

**`is defined`** est un test Jinja qui dit si une **variable existe**. On l'utilise pour les réglages facultatifs.

## Analogie

Vérifier qu'une case du formulaire est présente avant de la lire.

## En pratique

```yaml
- name: Régler le proxy
  ansible.builtin.debug:
    msg: "{{ proxy }}"
  when: proxy is defined
```

## Pièges courants

- Croire que ce test vérifie que la valeur n'est pas vide.
- Oublier qu'une valeur vide est quand même définie.

## À retenir

- Il teste l'existence avant l'usage.
- Son contraire : `is undefined`.
