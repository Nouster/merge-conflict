---
mot: PRECEDENCE
titre: Priorité des variables
niveau: 2
voir_aussi: [SURCHARGER, EXTRAVARS, DEFAULTS]
docs:
  - titre: Documentation d'Ansible – Ordre de priorité des variables
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_variables.html#understanding-variable-precedence
defis:
  - affirmation: "group_vars/all l'emporte sur group_vars/web."
    reponse: faux
    explication: "Le groupe le plus précis gagne."
    phrase: "Mémoriser les vingt niveaux : mieux vaut définir chaque variable à un seul endroit."
  - affirmation: "Ansible compte plus de vingt niveaux de priorité."
    reponse: vrai
    explication: "De defaults à `-e`."
    phrase: "Le mieux est de définir chaque variable à un seul endroit."
---

## Définition

La **précédence** est l'ordre qui décide quelle valeur gagne quand une variable est définie à plusieurs endroits. En gros : defaults de rôle, puis inventaire (all, groupe, hôte), puis `vars` du play, `set_fact`, et enfin `-e`, qui gagne toujours.

## Analogie

L'ordre hiérarchique d'une armée : en cas d'ordres contraires, le plus gradé l'emporte.

## En pratique

```bash
# Voir la valeur finale d'une variable pour une machine
ansible-inventory --host web1 --yaml
ansible web1 -m ansible.builtin.debug -a 'var=nginx_port'
```

## Pièges courants

- Mémoriser les vingt niveaux : mieux vaut définir chaque variable à un seul endroit.
- Croire que le dernier fichier lu gagne : c'est le niveau qui compte.

## À retenir

- Le niveau le plus précis et le plus tardif gagne ; `-e` gagne toujours.
- Le mieux est de définir chaque variable à un seul endroit.
