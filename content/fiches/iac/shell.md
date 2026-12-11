---
mot: SHELL
titre: Shell
niveau: 3
voir_aussi: [COMMAND, MODULE, IDEMPOTENCE]
docs:
  - titre: Documentation d'Ansible – Module shell
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/shell_module.html
defis:
  - affirmation: "`shell` est plus sûr que `command`."
    reponse: faux
    explication: "Il est plus exposé à l'injection : un `;` dans une variable suffit."
    phrase: "Utiliser `shell` quand `command` suffit : une variable qui contient `;` ou `$()` s'exécute comme du code."
  - affirmation: "Avec `shell`, les tubes et les redirections sont interprétés."
    reponse: vrai
    explication: "C'est son intérêt."
    phrase: "Un vrai shell : tubes, `>` et `$VAR` fonctionnent."
---

## Définition

Le module **`shell`** lance la commande **dans un vrai shell** : tubes, redirections et variables d'environnement fonctionnent. À réserver aux cas où `command` ne suffit pas, car il expose davantage à l'injection.

## Analogie

Dicter une phrase complète à un interprète qui sait lire les abréviations et les enchaînements.

## En pratique

```yaml
- name: Compter les utilisateurs
  ansible.builtin.shell: getent passwd | wc -l
  register: nb
  changed_when: false
```

## Pièges courants

- Utiliser `shell` quand `command` suffit : une variable qui contient `;` ou `$()` s'exécute comme du code.
- Le laisser marquer `changed` à chaque passage : il faut `changed_when` ou `creates`.

## À retenir

- Un vrai shell : tubes, `>` et `$VAR` fonctionnent.
- `command` par défaut, `shell` seulement si nécessaire.
- `changed_when` dit quand c'est vraiment un changement.
