---
mot: VAGRANT
titre: "Vagrant"
niveau: 1
voir_aussi: [TERRAFORM, PACKER, ANSIBLE]
docs:
  - titre: "Documentation de Vagrant"
    url: https://developer.hashicorp.com/vagrant/docs
defis:
  - affirmation: "Vagrant est lui-même un hyperviseur."
    reponse: faux
    explication: "Il pilote un fournisseur comme VirtualBox."
    phrase: "Prendre Vagrant pour un hyperviseur : il en pilote un."
  - affirmation: "Un `Vagrantfile` décrit la machine à créer."
    reponse: vrai
    explication: "Toute l'équipe obtient la même machine à partir de ce fichier."
    phrase: "Un `Vagrantfile` et `vagrant up` suffisent à recréer la machine."
---

## Définition

**Vagrant** crée des **machines de développement reproductibles** à partir d'un fichier, le `Vagrantfile`.

## Analogie

Une recette partagée : chacun prépare le même plat dans sa cuisine.

## En pratique

```bash
vagrant init hashicorp/bionic64
vagrant up     # crée et démarre la machine
vagrant ssh
```

## Pièges courants

- Prendre Vagrant pour un hyperviseur : il en pilote un.
- Modifier la machine à la main : le changement disparaît quand on la recrée.

## À retenir

- Un `Vagrantfile` et `vagrant up` suffisent à recréer la machine.
- `vagrant destroy` la supprime.
