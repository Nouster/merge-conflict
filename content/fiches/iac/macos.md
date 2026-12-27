---
mot: MACOS
titre: "macOS"
niveau: 1
voir_aussi: [ANSIBLE, SSH, HOTE]
docs:
  - titre: Documentation d'Ansible – Installation
    url: https://docs.ansible.com/ansible/latest/installation_guide/intro_installation.html
defis:
  - affirmation: "Ansible ne peut être lancé que depuis Linux."
    reponse: faux
    explication: "macOS convient aussi comme poste de contrôle."
    phrase: "Croire qu'il faut Linux pour lancer Ansible."
  - affirmation: "Un Mac peut piloter des serveurs Linux avec Ansible."
    reponse: vrai
    explication: "La connexion se fait en SSH."
    phrase: "Un Mac peut être le poste de contrôle."
---

## Définition

**macOS**, le système des ordinateurs Apple, peut servir de **nœud de contrôle** : la machine d'où l'on lance Ansible.

## Analogie

La télécommande : peu importe sa marque, tant qu'elle parle à la télévision.

## En pratique

```bash
python3 -m pip install --user ansible   # sur le Mac
ansible all -i inventaire.ini -m ping   # pilote les machines
```

## Pièges courants

- Croire qu'il faut Linux pour lancer Ansible.
- Croire que Windows natif peut être le poste de contrôle.

## À retenir

- Contrôle : Linux ou macOS.
- Un Mac peut être le poste de contrôle.
