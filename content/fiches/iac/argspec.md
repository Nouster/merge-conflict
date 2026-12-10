---
mot: ARGSPEC
titre: argument_specs
niveau: 2
voir_aussi: [MANDATORY, DEFAULTS, META]
docs:
  - titre: Documentation d'Ansible – Validation des arguments d'un rôle
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html#role-argument-validation
defis:
  - affirmation: "argument_specs ne sert qu'à la documentation."
    reponse: faux
    explication: "Il valide aussi les variables."
    phrase: "Décrire les variables dans un README et jamais ici : rien n'est vérifié."
  - affirmation: "Un type faux fait échouer le rôle avant sa première tâche."
    reponse: vrai
    explication: "Validation au démarrage."
    phrase: "Il sert aussi de documentation."
---

## Définition

`meta/argument_specs.yml` **décrit et valide** les variables qu'un rôle attend : type, valeurs permises, obligatoire ou non. Ansible vérifie tout **avant** la première tâche, et `ansible-doc` en tire la documentation.

## Analogie

Le contrôle des bagages avant l'embarquement : on refuse tout de suite ce qui ne passe pas.

## En pratique

```yaml
# roles/nginx/meta/argument_specs.yml
argument_specs:
  main:
    short_description: Installe nginx
    options:
      nginx_port:
        type: int
        default: 80
```

## Pièges courants

- Décrire les variables dans un README et jamais ici : rien n'est vérifié.
- Oublier de le mettre à jour quand on ajoute une variable.

## À retenir

- argument_specs valide les variables avant la première tâche.
- Il sert aussi de documentation.
