---
mot: REDHAT
titre: Famille RedHat
niveau: 1
voir_aussi: [FEDORA, DEBIAN, FACTS, WHEN]
docs:
  - titre: Documentation d'Ansible – Conditions
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_conditionals.html
defis:
  - affirmation: "Sur Fedora, `ansible_facts['os_family']` vaut `Fedora`."
    reponse: faux
    explication: "La famille vaut `RedHat` ; `Fedora` est la distribution."
    phrase: "Confondre famille et distribution : sur Fedora, `os_family` vaut `RedHat`."
  - affirmation: "La famille RedHat installe ses paquets avec `dnf`."
    reponse: vrai
    explication: "C'est le gestionnaire de ces distributions."
    phrase: "Famille `RedHat` : paquets avec `dnf`."
---

## Définition

**`RedHat`** est la **famille** de systèmes qu'Ansible attribue à RHEL, Fedora, Rocky Linux ou AlmaLinux. On la teste pour choisir les bonnes tâches.

## Analogie

Un nom de famille : plusieurs cousins le portent, chacun gardant son prénom.

## En pratique

```yaml
- ansible.builtin.dnf:
    name: httpd
  when: ansible_facts['os_family'] == 'RedHat'  # la famille
```

## Pièges courants

- Confondre famille et distribution : sur Fedora, `os_family` vaut `RedHat`.
- Écrire `redhat` en minuscules : la comparaison échoue.

## À retenir

- Famille `RedHat` : paquets avec `dnf`.
- La valeur s'écrit `RedHat`.
