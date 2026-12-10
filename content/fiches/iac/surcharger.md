---
mot: SURCHARGER
titre: Surcharger une variable
niveau: 2
voir_aussi: [PRECEDENCE, DEFAULTS, EXTRAVARS]
docs:
  - titre: Documentation d'Ansible – Ordre de priorité des variables
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_variables.html#understanding-variable-precedence
defis:
  - affirmation: "Si une variable est définie deux fois, Ansible lève une erreur."
    reponse: faux
    explication: "La plus prioritaire gagne en silence."
    phrase: "Surcharger la même variable à cinq niveaux : on ne sait plus d'où vient la valeur."
  - affirmation: "On surcharge les defaults d'un rôle depuis group_vars."
    reponse: vrai
    explication: "C'est fait pour ça."
    phrase: "On surcharge les defaults d'un rôle depuis son projet."
---

## Définition

**Surcharger** une variable, c'est la **redéfinir** à un niveau plus prioritaire pour remplacer sa valeur. Un rôle prévoit des valeurs par défaut, et chaque projet les surcharge dans group_vars, host_vars ou en ligne de commande, sans toucher au rôle.

## Analogie

Un réglage d'usine que l'on change dans les préférences.

## En pratique

```yaml
# group_vars/web.yml
# Le rôle prévoit nginx_port: 80 dans defaults/main.yml ;
# ce projet surcharge la valeur sans toucher au rôle.
nginx_port: 8080
```

## Pièges courants

- Surcharger la même variable à cinq niveaux : on ne sait plus d'où vient la valeur.
- Modifier le rôle partagé au lieu de surcharger dans son projet.

## À retenir

- La valeur la plus prioritaire gagne, sans erreur.
- On surcharge les defaults d'un rôle depuis son projet.
