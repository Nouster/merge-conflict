---
mot: GALAXY
titre: Galaxy
niveau: 2
voir_aussi: [ROLE, COLLECTION]
docs:
  - titre: Documentation d'Ansible – Galaxy
    url: https://docs.ansible.com/ansible/latest/galaxy/user_guide.html
defis:
  - affirmation: "Les contenus de Galaxy sont tous vérifiés par Red Hat."
    reponse: faux
    explication: "Ils sont publiés par la communauté : on les relit avant de les installer."
    phrase: "Installer un contenu sans le lire : c'est du code qui tournera avec les droits d'administrateur sur tes machines."
  - affirmation: "Un fichier `requirements.yml` permet de figer les versions des contenus installés."
    reponse: vrai
    explication: "Chacun obtient alors les mêmes."
    phrase: "Ne pas figer les versions : un `requirements.yml` évite qu'un rôle change sous tes pieds."
---

## Définition

**Galaxy** est le dépôt public où la communauté partage des **rôles** et des **collections** prêts à l'emploi. On les récupère avec `ansible-galaxy`, par un nom de la forme `auteur.nom`.

## Analogie

Un magasin d'applications : pratique, mais on lit les avis avant d'installer quoi que ce soit chez soi.

## En pratique

```bash
ansible-galaxy role install geerlingguy.nginx
ansible-galaxy collection install community.general
```

## Pièges courants

- Installer un contenu sans le lire : c'est du code qui tournera avec les droits d'administrateur sur tes machines.
- Ne pas figer les versions : un `requirements.yml` évite qu'un rôle change sous tes pieds.

## À retenir

- Contenus partagés par la communauté.
- `ansible-galaxy install`, avec un `requirements.yml` pour les versions.
