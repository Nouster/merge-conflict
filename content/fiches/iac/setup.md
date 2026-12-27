---
mot: SETUP
titre: "Module setup"
niveau: 1
voir_aussi: [FACTS, MODULE, PLAYBOOK]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.setup
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/setup_module.html
defis:
  - affirmation: "Il faut toujours écrire une tâche `setup` pour avoir les facts."
    reponse: faux
    explication: "Un play les collecte par défaut."
    phrase: "Ajouter la tâche à la main : un play collecte déjà les facts."
  - affirmation: "`gather_facts: false` empêche la collecte automatique."
    reponse: vrai
    explication: "Les variables de facts ne sont alors pas remplies."
    phrase: "`gather_facts: false` : pas de collecte automatique."
---

## Définition

Le module **`setup`** **collecte les facts** d'une machine : système, réseau, mémoire. Ansible le lance au début de chaque play.

## Analogie

La prise des constantes avant une consultation : poids, tension, température.

## En pratique

```bash
ansible web1 -m setup                                   # tous les facts
ansible web1 -m setup -a 'filter=ansible_distribution*' # une partie
```

## Pièges courants

- Ajouter la tâche à la main : un play collecte déjà les facts.
- Désactiver la collecte puis lire un fact : la variable est absente.

## À retenir

- `setup` remplit les facts.
- `gather_facts: false` : pas de collecte automatique.
