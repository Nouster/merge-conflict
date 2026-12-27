---
mot: USER
titre: "Module user"
niveau: 2
voir_aussi: [MODULE, BECOME, PRESENT, ABSENT]
docs:
  - titre: "Ansible – module user"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/user_module.html
defis:
  - affirmation: "`state: absent` supprime aussi le dossier personnel."
    reponse: faux
    explication: "Il faut ajouter `remove: true`."
    phrase: "Mettre `groups` sans `append: true` : les autres groupes secondaires sont retirés."
  - affirmation: "Le module `user` peut ajouter un compte à des groupes."
    reponse: vrai
    explication: "Avec le paramètre `groups`."
    phrase: "Il gère les comptes."
---

## Définition

Le module **`user`** **crée, modifie ou supprime un compte** sur la machine gérée. On décrit le compte voulu, pas la commande.

## Analogie

Le service du personnel : on indique qui doit avoir un badge, il s'en occupe.

## En pratique

```yaml
- ansible.builtin.user:
    name: deploy        # compte voulu
    groups: docker
    append: true
  become: true
```

## Pièges courants

- Mettre `groups` sans `append: true` : les autres groupes secondaires sont retirés.
- Donner un mot de passe en clair : le module attend une valeur hachée.

## À retenir

- Il gère les comptes.
- `append: true` ajoute sans remplacer.
