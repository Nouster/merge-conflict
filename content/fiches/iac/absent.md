---
mot: ABSENT
titre: "state: absent"
niveau: 1
voir_aussi: [PRESENT, APT, FICHIER]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.file
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/file_module.html
defis:
  - affirmation: "Pour retirer un paquet, on supprime la tâche qui l'installait."
    reponse: faux
    explication: "Il resterait installé."
    phrase: "Effacer la tâche d'installation en croyant désinstaller : le paquet reste sur les serveurs."
  - affirmation: "`state: absent` sur un fichier le supprime s'il existe."
    reponse: vrai
    explication: "Sinon, rien ne se passe."
    phrase: "`absent` ne fait rien si l'élément n'existe déjà plus."
---

## Définition

`state: absent` demande qu'un élément **n'existe pas** : paquet désinstallé, fichier supprimé, utilisateur retiré. S'il est déjà absent, Ansible ne fait rien.

## Analogie

Une liste de courses avec une ligne « pas de sucre » : on retire ce qui en contient.

## En pratique

```yaml
- name: telnet n'est pas installé
  ansible.builtin.apt:
    name: telnet
    state: absent
```

## Pièges courants

- Effacer la tâche d'installation en croyant désinstaller : le paquet reste sur les serveurs.
- L'utiliser sur un dossier sans mesurer qu'il est supprimé avec tout son contenu.

## À retenir

- Pour retirer quelque chose, on le déclare `absent`.
- `absent` ne fait rien si l'élément n'existe déjà plus.
