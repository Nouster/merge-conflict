---
mot: UFW
titre: UFW
niveau: 3
voir_aussi: [ANSIBLE, SSH, MODULE, PRESENT]
docs:
  - titre: Documentation Ansible – Module ufw
    url: https://docs.ansible.com/ansible/latest/collections/community/general/ufw_module.html
defis:
  - affirmation: "Activer UFW ne peut jamais couper une connexion SSH."
    reponse: faux
    explication: "Sans règle pour SSH, on peut perdre l'accès."
    phrase: "Activer le pare-feu avant d'autoriser SSH : on s'enferme dehors."
  - affirmation: "Le module `community.general.ufw` gère ce pare-feu."
    reponse: vrai
    explication: "Il ajoute des règles et l'active."
    phrase: "UFW se pilote avec un module Ansible."
---

## Définition

**UFW** (Uncomplicated Firewall) est une interface **simplifiée** du pare-feu d'Ubuntu : on dit quels ports autoriser ou refuser.

## Analogie

La liste des invités à l'entrée d'une fête.

## En pratique

```yaml
- name: Autoriser SSH
  community.general.ufw:
    rule: allow
    port: "22"
    proto: tcp
```

## Pièges courants

- Activer le pare-feu avant d'autoriser SSH : on s'enferme dehors.
- Croire que les règles agissent alors qu'UFW n'est pas activé.

## À retenir

- UFW se pilote avec un module Ansible.
- Puis activer avec `state: enabled`.
