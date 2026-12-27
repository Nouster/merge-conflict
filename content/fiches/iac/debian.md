---
mot: DEBIAN
titre: Famille Debian
niveau: 1
voir_aussi: [APT, REDHAT, FACTS]
docs:
  - titre: Documentation d'Ansible – Conditions
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_conditionals.html
defis:
  - affirmation: "Sur Ubuntu, `ansible_facts['distribution']` vaut `Debian`."
    reponse: faux
    explication: "La distribution vaut `Ubuntu` ; la famille vaut `Debian`."
    phrase: "Confondre famille et distribution : sur Ubuntu, seule `os_family` vaut `Debian`."
  - affirmation: "Ubuntu appartient à la famille Debian."
    reponse: vrai
    explication: "Elle en est dérivée et utilise apt."
    phrase: "Famille `Debian` : Debian, Ubuntu… avec `apt`."
---

## Définition

**`Debian`** est la **famille** qu'Ansible attribue à Debian et à ses dérivées, comme Ubuntu. On la teste pour choisir `apt`.

## Analogie

Un tronc d'arbre : Ubuntu en est une branche.

## En pratique

```yaml
- ansible.builtin.apt:
    name: apache2
  when: ansible_facts['os_family'] == 'Debian'  # aussi Ubuntu
```

## Pièges courants

- Confondre famille et distribution : sur Ubuntu, seule `os_family` vaut `Debian`.
- Lancer des tâches `apt` sans condition sur un parc mélangé.

## À retenir

- Famille `Debian` : Debian, Ubuntu… avec `apt`.
- La valeur s'écrit `Debian`.
