---
mot: ASSERT
titre: "assert"
niveau: 1
voir_aussi: [WHEN, PLAYBOOK, MODULE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.assert
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/assert_module.html
defis:
  - affirmation: "`assert` corrige la machine quand la condition est fausse."
    reponse: faux
    explication: "Il ne change rien : il fait échouer la tâche."
    phrase: "Attendre qu'il répare : il constate et fait échouer."
  - affirmation: "`that` peut contenir plusieurs conditions, qui doivent toutes être vraies."
    reponse: vrai
    explication: "Elles sont combinées par un « et »."
    phrase: "Toutes les conditions de `that` doivent être vraies."
---

## Définition

Le module **`assert`** **vérifie des conditions** et fait échouer la tâche si l'une est fausse. Il sert à contrôler les prérequis.

## Analogie

Le contrôle avant décollage : au moindre voyant rouge, on ne part pas.

## En pratique

```yaml
- name: assez de mémoire
  ansible.builtin.assert:
    that: ansible_facts['memtotal_mb'] >= 1024  # sinon échec
    fail_msg: "Il faut au moins 1 Go"
```

## Pièges courants

- Attendre qu'il répare : il constate et fait échouer.
- Entourer les conditions de `{{ }}` : `that` est déjà évalué comme une expression.

## À retenir

- Vérifie, ne change rien.
- Toutes les conditions de `that` doivent être vraies.
