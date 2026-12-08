---
mot: HOTE
titre: Hôte
niveau: 1
voir_aussi: [INVENTAIRE, GROUPE, SSH]
docs:
  - titre: Documentation d'Ansible – L'inventaire
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html
defis:
  - affirmation: "L'hôte est la machine depuis laquelle on lance Ansible."
    reponse: faux
    explication: "C'est une machine cible ; le poste de contrôle est un autre rôle."
    phrase: "Confondre l'hôte, qui est la cible, et le poste de contrôle, d'où l'on lance Ansible."
  - affirmation: "Une ligne `web1 ansible_user=ada` de l'inventaire règle l'utilisateur SSH de cet hôte."
    reponse: vrai
    explication: "Chaque hôte peut avoir ses propres variables."
    phrase: "On peut lui donner des variables : `ansible_user`, `ansible_port`."
---

## Définition

Un **hôte** est une **machine gérée** par Ansible : serveur, machine virtuelle ou conteneur, désigné par un nom ou une adresse dans l'inventaire. La ligne `hosts:` d'un play choisit sur lesquels agir.

## Analogie

Une maison dans la liste de visites d'un plombier : il passe dans chacune, avec ses outils.

## En pratique

```ini
web1.example.com ansible_user=ada ansible_port=2222
```

## Pièges courants

- Confondre l'hôte, qui est la cible, et le poste de contrôle, d'où l'on lance Ansible.
- Écrire un nom qui ne se résout pas : la machine reste injoignable, vérifie le DNS ou l'adresse IP.

## À retenir

- La cible d'Ansible.
- On peut lui donner des variables : `ansible_user`, `ansible_port`.
