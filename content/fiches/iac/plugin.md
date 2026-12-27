---
mot: PLUGIN
titre: "Plugin Ansible"
niveau: 2
voir_aussi: [MODULE, LOOKUP, COLLECTION]
docs:
  - titre: "Ansible – travailler avec les plugins"
    url: https://docs.ansible.com/ansible/latest/plugins/plugins.html
defis:
  - affirmation: "Un lookup s'exécute sur la machine gérée."
    reponse: faux
    explication: "Il s'exécute sur le contrôleur."
    phrase: "Le confondre avec un module, qui agit en général sur la cible."
  - affirmation: "Une collection peut distribuer des plugins."
    reponse: vrai
    explication: "Avec des modules et des rôles."
    phrase: "Il étend Ansible."
---

## Définition

Un **plugin** **ajoute une capacité à Ansible** lui-même : filtrer, chercher des données, se connecter, afficher. Il tourne sur le contrôleur.

## Analogie

Les accessoires d'un robot de cuisine : l'appareil est le même, il sait faire plus.

## En pratique

```yaml
- ansible.builtin.debug:
    msg: "{{ lookup('ansible.builtin.env', 'HOME') }}"  # plugin lookup
```

## Pièges courants

- Le confondre avec un module, qui agit en général sur la cible.
- Écrire un module alors qu'un filtre suffit.

## À retenir

- Il étend Ansible.
- Il tourne sur le contrôleur.
