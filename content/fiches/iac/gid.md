---
mot: GID
titre: "GID (identifiant de groupe)"
niveau: 1
voir_aussi: [ROOT, GROUPE, HOME]
docs:
  - titre: "Documentation d'Ansible – Module group"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/group_module.html
defis:
  - affirmation: "Un GID est le nom en toutes lettres d'un groupe."
    reponse: faux
    explication: "C'est un numéro ; le nom n'est qu'une étiquette associée."
    phrase: "Confondre le nom d'un groupe avec son GID, le numéro que le système compare."
  - affirmation: "Chaque groupe Linux a un numéro, son GID."
    reponse: vrai
    explication: "Le système s'en sert pour vérifier les droits sur les fichiers."
    phrase: "Le GID est le numéro d'un groupe."
---

## Définition

Le **GID** (group ID) est le **numéro qui identifie un groupe** sous Linux. Les droits des fichiers enregistrent ce numéro, pas le nom.

## Analogie

Le numéro d'une équipe au vestiaire : le nom sur la porte peut changer, le numéro reste sur les casiers.

## En pratique

```yaml
- name: Créer le groupe deploy
  ansible.builtin.group:
    name: deploy
    gid: 1500  # même numéro sur toutes les machines
```

## Pièges courants

- Confondre le nom d'un groupe avec son GID, le numéro que le système compare.
- Laisser le numéro au hasard alors que des machines partagent des fichiers.

## À retenir

- Le GID est le numéro d'un groupe.
- Il se fixe avec `gid:` dans le module `group`.
