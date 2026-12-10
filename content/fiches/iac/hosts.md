---
mot: HOSTS
titre: hosts
niveau: 1
voir_aussi: [PLAYBOOK, MOTIF, GROUPE]
docs:
  - titre: Documentation d'Ansible – Les playbooks
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html
defis:
  - affirmation: "`hosts` liste des adresses IP à pinguer."
    reponse: faux
    explication: "Il dit sur quelles machines agir."
    phrase: "Le confondre avec le fichier d'inventaire : `hosts` ne fait que choisir dans ce que l'inventaire connaît."
  - affirmation: "`hosts` accepte un groupe, une machine ou un motif."
    reponse: vrai
    explication: "`web`, `web1`, `web:!web3`."
    phrase: "Il accepte un groupe, une machine ou un motif."
---

## Définition

**hosts** est la ligne d'un play qui dit **où agir** : un groupe, une machine ou un motif. Sans elle, le play ne sait pas sur quelles machines lancer ses tâches.

## Analogie

L'adresse sur l'enveloppe.

## En pratique

```yaml
- name: Configurer les serveurs web
  hosts: web
  tasks:
    - name: Vérifier la connexion
      ansible.builtin.ping:
```

## Pièges courants

- Le confondre avec le fichier d'inventaire : `hosts` ne fait que choisir dans ce que l'inventaire connaît.
- Viser un groupe qui n'existe pas : Ansible prévient et ne fait rien.

## À retenir

- `hosts` dit où le play agit.
- Il accepte un groupe, une machine ou un motif.
