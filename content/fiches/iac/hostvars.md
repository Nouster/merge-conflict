---
mot: HOSTVARS
titre: host_vars
niveau: 1
voir_aussi: [GROUPVARS, HOTE, INVENTAIRE]
docs:
  - titre: Documentation d'Ansible – Organiser host_vars et group_vars
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html#organizing-host-and-group-variables
defis:
  - affirmation: "Une variable de groupe l'emporte sur une variable d'hôte."
    reponse: faux
    explication: "C'est l'inverse."
    phrase: "Croire que la valeur du groupe l'emporte : la plus précise gagne."
  - affirmation: "`host_vars/web1.yml` ne concerne que la machine web1."
    reponse: vrai
    explication: "Une seule machine."
    phrase: "Une variable d'hôte remplace celle du groupe."
---

## Définition

Le dossier **host_vars** range les variables d'**une seule machine** : `host_vars/web1.yml`. Elles sont plus précises que celles du groupe, donc elles les **remplacent**.

## Analogie

Une consigne écrite sur la porte d'un bureau : elle passe avant le règlement de l'étage.

## En pratique

```yaml
# host_vars/web1.yml
max_clients: 50
```

## Pièges courants

- Croire que la valeur du groupe l'emporte : la plus précise gagne.
- Multiplier les exceptions par machine : le parc devient difficile à lire.

## À retenir

- `host_vars` : les variables d'une seule machine.
- Une variable d'hôte remplace celle du groupe.
