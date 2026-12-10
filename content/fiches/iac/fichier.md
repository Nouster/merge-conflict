---
mot: FICHIER
titre: Module file
niveau: 1
voir_aussi: [LINEINFILE, ABSENT, MODULE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.file
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/file_module.html
defis:
  - affirmation: "Le module file sert à écrire le contenu d'un fichier."
    reponse: faux
    explication: "Il gère l'objet et ses droits."
    phrase: "Écrire `mode: 755` sans guillemets : YAML peut le lire comme un nombre décimal."
  - affirmation: "Avec `state: directory`, le module file crée un dossier."
    reponse: vrai
    explication: "Et ses parents si besoin."
    phrase: "`state: directory` crée un dossier."
---

## Définition

Le module `file` gère des **fichiers et dossiers** comme objets : les créer, les supprimer, changer leur propriétaire et leurs **droits**. Pour le contenu, on utilise `copy` ou `template`.

## Analogie

Le concierge qui pose les serrures et distribue les clés, sans écrire dans les pièces.

## En pratique

```yaml
- name: Le dossier de l'appli existe
  ansible.builtin.file:
    path: /opt/appli
    state: directory
    owner: www-data
    mode: '0755'
```

## Pièges courants

- Écrire `mode: 755` sans guillemets : YAML peut le lire comme un nombre décimal.
- L'utiliser pour écrire du contenu : c'est le rôle de `copy` ou `template`.

## À retenir

- `file` gère l'existence et les droits, pas le contenu.
- `state: directory` crée un dossier.
