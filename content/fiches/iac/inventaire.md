---
mot: INVENTAIRE
titre: Inventaire
niveau: 1
voir_aussi: [HOTE, GROUPE, SSH]
docs:
  - titre: Documentation d'Ansible – L'inventaire
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html
defis:
  - affirmation: "Sans option `-i`, Ansible devine l'inventaire à partir du playbook."
    reponse: faux
    explication: "Il lit un inventaire par défaut, souvent vide."
    phrase: "Oublier `-i` : Ansible lit alors l'inventaire par défaut, souvent vide."
  - affirmation: "Un inventaire peut s'écrire en INI ou en YAML."
    reponse: vrai
    explication: "Les deux formats sont acceptés."
    phrase: "Écrit en INI ou en YAML, choisi avec `-i`."
---

## Définition

L'**inventaire** est la liste des **machines** qu'Ansible peut gérer, rangées en **groupes**. Il s'écrit en INI ou en YAML, et se choisit avec l'option `-i`.

## Analogie

Le carnet d'adresses : sans lui, impossible de savoir qui appeler.

## En pratique

```ini
[web]
web1.example.com
web2.example.com

[db]
db1.example.com ansible_user=ada
```

## Pièges courants

- Oublier `-i` : Ansible lit alors l'inventaire par défaut, souvent vide.
- Y mettre des mots de passe en clair : le fichier est commité et lu par toute l'équipe.

## À retenir

- Des hôtes rangés en groupes.
- Écrit en INI ou en YAML, choisi avec `-i`.
