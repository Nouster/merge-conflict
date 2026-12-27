---
mot: REMOTE
titre: "remote_user"
niveau: 1
voir_aussi: [SSH, BECOME, ROOT]
docs:
  - titre: "Documentation d'Ansible – Connexion aux machines"
    url: https://docs.ansible.com/ansible/latest/inventory_guide/connection_details.html
defis:
  - affirmation: "`remote_user` sert à devenir root après la connexion."
    reponse: faux
    explication: "Il choisit le compte de connexion ; l'élévation passe par `become`."
    phrase: "Confondre `remote_user`, qui se connecte, avec `become`, qui change d'utilisateur."
  - affirmation: "`remote_user` fixe le compte utilisé pour la connexion SSH."
    reponse: vrai
    explication: "Sans lui, Ansible prend en général le nom de l'utilisateur local."
    phrase: "`remote_user` choisit le compte de connexion."
---

## Définition

**`remote_user`** indique **le compte utilisé pour se connecter** à la machine gérée. On le règle dans un playbook ou dans `ansible.cfg`.

## Analogie

Le badge présenté à l'entrée d'un bâtiment : il dit sous quel nom on entre.

## En pratique

```yaml
- hosts: web
  remote_user: deploy  # compte SSH
  become: true         # puis élévation
  tasks: []
```

## Pièges courants

- Confondre `remote_user`, qui se connecte, avec `become`, qui change d'utilisateur.
- Oublier qu'une variable `ansible_user` de l'inventaire prend le dessus.

## À retenir

- `remote_user` choisit le compte de connexion.
- En ligne de commande, l'option est `-u`.
