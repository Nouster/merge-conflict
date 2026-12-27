---
mot: COMBINE
titre: combine
niveau: 2
voir_aussi: [ZIPMAP, FACTS]
docs:
  - titre: Documentation d'Ansible – Fusionner des dictionnaires
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_filters.html#combining-hashes-dictionaries
defis:
  - affirmation: "Le filtre combine fusionne par défaut les sous-dictionnaires."
    reponse: faux
    explication: "Il faut recursive=True ; sinon le sous-dictionnaire est remplacé."
    phrase: "Oublier recursive=True : un sous-dictionnaire est écrasé en entier."
  - affirmation: "Pour une clé commune, combine garde la valeur du dictionnaire passé en argument."
    reponse: vrai
    explication: "Le second l'emporte."
    phrase: "Le dictionnaire de droite gagne."
---

## Définition

Le filtre **`combine`** **fusionne des dictionnaires**. Pour une même clé, le dernier l'emporte : on part de valeurs par défaut et on les surcharge.

## Analogie

Un calque posé sur un plan : là où il écrit, il masque le dessous.

## En pratique

```yaml
- ansible.builtin.set_fact:
    conf: "{{ defauts | combine(perso, recursive=True) }}"
```

## Pièges courants

- Oublier recursive=True : un sous-dictionnaire est écrasé en entier.
- Inverser l'ordre : les valeurs par défaut écrasent alors les tiennes.

## À retenir

- Le dictionnaire de droite gagne.
- `recursive=True` fusionne en profondeur.
