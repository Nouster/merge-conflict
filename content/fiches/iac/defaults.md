---
mot: DEFAULTS
titre: Dossier defaults
niveau: 2
voir_aussi: [SURCHARGER, ROLE, PRECEDENCE]
docs:
  - titre: Documentation d'Ansible – Structure d'un rôle
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html#role-directory-structure
defis:
  - affirmation: "Les variables de defaults l'emportent sur group_vars."
    reponse: faux
    explication: "Elles sont les plus faibles."
    phrase: "Mettre dans `vars/` ce qui devrait être dans `defaults/` : on ne peut plus le surcharger facilement."
  - affirmation: "`defaults/main.yml` documente les réglages qu'un rôle accepte."
    reponse: vrai
    explication: "C'est sa vitrine."
    phrase: "Il documente les réglages du rôle."
---

## Définition

Le dossier **defaults** d'un rôle contient les **valeurs par défaut** de ses variables. Ce sont les plus **faibles** : n'importe quel autre niveau les remplace. Bien commentées, elles servent de mode d'emploi du rôle.

## Analogie

Les réglages d'usine d'un appareil, faits pour être changés.

## En pratique

```yaml
# roles/nginx/defaults/main.yml
# Port d'écoute du serveur
nginx_port: 80
# Nombre de processus
nginx_workers: auto
```

## Pièges courants

- Mettre dans `vars/` ce qui devrait être dans `defaults/` : on ne peut plus le surcharger facilement.
- Ne rien commenter : l'utilisateur du rôle doit lire tout le code.

## À retenir

- defaults a la priorité la plus faible.
- Il documente les réglages du rôle.
