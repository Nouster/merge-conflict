---
mot: COMMAND
titre: Command
niveau: 3
voir_aussi: [SHELL, MODULE, IDEMPOTENCE]
docs:
  - titre: Documentation d'Ansible – Module command
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/command_module.html
defis:
  - affirmation: "Dans `command`, le tube `|` fonctionne comme dans un terminal."
    reponse: faux
    explication: "Il n'y a pas de shell : `|` n'est pas interprété."
    phrase: "Écrire un tube ou une redirection avec `command` : `|` et `>` ne sont pas interprétés."
  - affirmation: "`creates:` permet à `command` de ne pas se relancer si un fichier existe."
    reponse: vrai
    explication: "Cela le rend idempotent."
    phrase: "`creates:` le rend idempotent."
---

## Définition

Le module **`command`** lance un programme **sans passer par un shell** : ni `|`, ni `>`, ni `$VAR`. C'est plus sûr que `shell`. Il n'est pas idempotent seul : on lui ajoute `creates:` ou `changed_when:`.

## Analogie

Donner un ordre précis à un ouvrier : il l'exécute à la lettre, sans interpréter les raccourcis.

## En pratique

```yaml
- name: Initialiser la base une seule fois
  ansible.builtin.command: /opt/app/init-db.sh
  args:
    creates: /var/lib/app/.initialise
```

## Pièges courants

- Écrire un tube ou une redirection avec `command` : `|` et `>` ne sont pas interprétés.
- Le laisser sans `creates:` ni `changed_when:` : il marque `changed` à chaque passage.

## À retenir

- Pas de shell : ni `|`, ni `>`, ni `$VAR`.
- Plus sûr que `shell`.
- `creates:` le rend idempotent.
