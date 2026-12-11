---
mot: REUTILISABLE
titre: Rôle réutilisable
niveau: 2
voir_aussi: [ROLE, DEFAULTS, GALAXY]
docs:
  - titre: Documentation d'Ansible – Réutiliser les rôles
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html
defis:
  - affirmation: "Un rôle réutilisable contient les noms de serveurs de son projet."
    reponse: faux
    explication: "Ceux-ci restent dans l'inventaire."
    phrase: "Copier le rôle dans chaque projet et le modifier : dix versions divergentes."
  - affirmation: "Un rôle réutilisable expose ses réglages dans defaults."
    reponse: vrai
    explication: "On l'adapte sans le modifier."
    phrase: "On l'adapte par ses defaults, sans le modifier."
---

## Définition

Un rôle **réutilisable** fait une seule chose et ne dépend pas d'un projet : pas de nom de serveur ni de mot de passe en dur. Ses réglages sont dans `defaults/`, documentés, et on l'adapte par surcharge au lieu de le copier.

## Analogie

Une prise électrique standard : n'importe quel appareil s'y branche.

## En pratique

```yaml
# Le même rôle, réglé différemment dans deux projets
- name: Site vitrine
  hosts: vitrine
  roles:
    - role: nginx
      vars:
        nginx_port: 80
```

## Pièges courants

- Copier le rôle dans chaque projet et le modifier : dix versions divergentes.
- Mettre trop de choses dans un même rôle : on ne peut plus en réutiliser une partie.

## À retenir

- Pas de valeur propre à un projet dans le rôle.
- On l'adapte par ses defaults, sans le modifier.
