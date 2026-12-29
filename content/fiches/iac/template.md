---
mot: TEMPLATE
titre: Template
niveau: 3
voir_aussi: []
docs:
- titre: docs.ansible.com
  url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/template_module.html
defis:
- affirmation: Fichier à variables.
  reponse: vrai
  explication: Un template est un fichier à trous, complété avec des variables au déploiement..
  phrase: Fichier à variables.
- affirmation: 'Bonne idée : modifier le fichier généré sur le serveur.'
  reponse: faux
  explication: Il sera écrasé.
  phrase: 'Modifier le fichier généré sur le serveur : il sera écrasé.'
---

## Définition

Un **template** est un fichier à trous, complété avec des variables au déploiement.

## Analogie

Une lettre type dont on remplit le nom.

## En pratique

```yaml
- ansible.builtin.template:
    src: nginx.conf.j2 # variables remplacées
    dest: /etc/nginx/nginx.conf
```

## Pièges courants

- Modifier le fichier généré sur le serveur : il sera écrasé.
- Y coder une logique complexe : préparer les données avant.

## À retenir

- Fichier à variables.
- Jinja2 avec Ansible.
