---
mot: PRESENT
titre: "state: present"
niveau: 1
voir_aussi: [ABSENT, APT, MODULE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.apt
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/apt_module.html
defis:
  - affirmation: "`state: present` met toujours le paquet à la dernière version."
    reponse: faux
    explication: "C'est `latest` qui fait ça."
    phrase: "Le confondre avec `latest`, qui met à jour à chaque lancement."
  - affirmation: "`present` est la valeur par défaut de nombreux modules."
    reponse: vrai
    explication: "Installer si absent."
    phrase: "C'est souvent la valeur par défaut."
---

## Définition

`state: present` demande qu'un élément **existe** : paquet installé, utilisateur créé, ligne présente. S'il est déjà là, Ansible ne touche à rien, même si une version plus récente existe.

## Analogie

Vérifier qu'il y a du lait dans le frigo, pas forcément la brique la plus fraîche.

## En pratique

```yaml
- name: git est installé
  ansible.builtin.apt:
    name: git
    state: present
```

## Pièges courants

- Le confondre avec `latest`, qui met à jour à chaque lancement.
- L'écrire avec une faute (`presnt`) : le module refuse la valeur.

## À retenir

- `present` : l'élément doit exister, sans forcer de mise à jour.
- C'est souvent la valeur par défaut.
