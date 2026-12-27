---
mot: KERNEL
titre: "Kernel (noyau)"
niveau: 1
voir_aussi: [FACTS, SOCKET, SETUP]
docs:
  - titre: Documentation d'Ansible – Facts
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_vars_facts.html
defis:
  - affirmation: "Un nouveau noyau installé est utilisé immédiatement."
    reponse: faux
    explication: "Il n'est chargé qu'au redémarrage."
    phrase: "Oublier le redémarrage après sa mise à jour."
  - affirmation: "Ansible expose la version du noyau dans un fact."
    reponse: vrai
    explication: "C'est `ansible_facts['kernel']`."
    phrase: "Sa version est dans `ansible_facts['kernel']`."
---

## Définition

Le **kernel**, ou noyau, est le **cœur du système** : il répartit le matériel entre les programmes et les isole.

## Analogie

Le chef de gare : les trains ne touchent pas aux aiguillages, ils passent par lui.

## En pratique

```bash
uname -r                                        # version du noyau
ansible all -m setup -a 'filter=ansible_kernel'
```

## Pièges courants

- Oublier le redémarrage après sa mise à jour.
- Confondre noyau et distribution : Debian et Red Hat utilisent le noyau Linux.

## À retenir

- Le cœur du système.
- Sa version est dans `ansible_facts['kernel']`.
