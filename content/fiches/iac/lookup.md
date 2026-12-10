---
mot: LOOKUP
titre: lookup
niveau: 2
voir_aussi: [JINJA, VARS, HOSTVARS]
docs:
  - titre: Documentation d'Ansible – Les lookups
    url: https://docs.ansible.com/ansible/latest/plugins/lookup.html
defis:
  - affirmation: "Un lookup lit un fichier sur la machine cible."
    reponse: faux
    explication: "Sur la machine qui lance Ansible."
    phrase: "Croire qu'il lit sur le serveur distant : pour cela, il faut `slurp` ou `fetch`."
  - affirmation: "`lookup('env', 'HOME')` lit une variable d'environnement locale."
    reponse: vrai
    explication: "Côté contrôleur."
    phrase: "On l'appelle dans une expression Jinja."
---

## Définition

Un **lookup** va chercher une donnée **sur la machine qui lance Ansible** (le contrôleur) : un fichier, une variable d'environnement, un secret. On l'appelle dans une expression Jinja.

## Analogie

Consulter son propre carnet avant d'aller chez le client.

## En pratique

```yaml
- name: Autoriser ma clé publique
  ansible.posix.authorized_key:
    user: deploy
    key: "{{ lookup('ansible.builtin.file', 'cles/deploy.pub') }}"
```

## Pièges courants

- Croire qu'il lit sur le serveur distant : pour cela, il faut `slurp` ou `fetch`.
- Appeler un lookup coûteux dans une boucle : il est relancé à chaque tour.

## À retenir

- Un lookup lit sur le contrôleur, pas sur la cible.
- On l'appelle dans une expression Jinja.
