---
mot: FILES
titre: Dossier files
niveau: 2
voir_aussi: [TEMPLATES, ROLE, FICHIER]
docs:
  - titre: Documentation d'Ansible – Structure d'un rôle
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html#role-directory-structure
defis:
  - affirmation: "Les fichiers du dossier files sont remplis avec les variables."
    reponse: faux
    explication: "Ils sont copiés tels quels."
    phrase: "Y mettre un fichier qui contient une variable `{{ … }}` : elle ne sera pas remplacée."
  - affirmation: "Dans un rôle, `copy: src=logo.png` va chercher dans `files/` sans chemin."
    reponse: vrai
    explication: "Recherche automatique."
    phrase: "copy y cherche automatiquement dans un rôle."
---

## Définition

Le dossier **files** d'un rôle contient des fichiers **copiés tels quels** sur les machines : une image, un certificat public, un script. Les modules `copy` et `script` y cherchent automatiquement.

## Analogie

Des photocopies : on distribue exactement le même document à chacun.

## En pratique

```yaml
- name: Copier le logo
  ansible.builtin.copy:
    src: logo.png
    dest: /var/www/logo.png
    mode: '0644'
```

## Pièges courants

- Y mettre un fichier qui contient une variable `{{ … }}` : elle ne sera pas remplacée.
- Y ranger un gros binaire : il alourdit le dépôt.

## À retenir

- files : des fichiers copiés sans modification.
- copy y cherche automatiquement dans un rôle.
