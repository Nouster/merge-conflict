---
mot: ANSIBLE
titre: "Ansible"
niveau: 3
voir_aussi: [DORA, PROGRESSIVE, SONARQUBE]
docs:
  - titre: "docs.ansible.com – Ansible"
    url: https://docs.ansible.com/
defis:
  - affirmation: "Ansible agit par SSH sans agent."
    reponse: vrai
    explication: "**Ansible** configure des machines par SSH à partir de fichiers YAML, sans agent."
    phrase: "Sans agent."
  - affirmation: "Tout playbook est idempotent sans effort."
    reponse: faux
    explication: "Stocker des secrets en clair dans l'inventaire les expose."
    phrase: "Un playbook n'est pas idempotent d'office : une commande brute se rejoue à chaque fois."
---

## Définition

**Ansible** configure des machines par SSH à partir de fichiers YAML, sans agent.

## Analogie

Une liste de consignes envoyée à toutes les chambres.

## En pratique

```yaml
- hosts: web
  tasks:
    - name: installer nginx
      apt:
        name: nginx
```

## Pièges courants

- Un playbook n'est pas idempotent d'office : une commande brute se rejoue à chaque fois.
- Stocker des secrets en clair dans l'inventaire les expose.

## À retenir

- Sans agent.
- État voulu.
