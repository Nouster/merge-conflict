---
mot: NETCONF
titre: "NETCONF"
niveau: 3
voir_aussi: [ANSIBLE, SSH]
docs:
  - titre: "Ansible – Connexion netconf"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/netcommon/netconf_connection.html
defis:
  - affirmation: "NETCONF échange du texte libre comme un terminal."
    reponse: faux
    explication: "Il échange des messages XML structurés."
    phrase: "Le confondre avec une session SSH où l'on tape des commandes."
  - affirmation: "NETCONF passe généralement par SSH."
    reponse: vrai
    explication: "Son port habituel est le 830."
    phrase: "XML sur SSH, port 830."
---

## Définition

**NETCONF** est un protocole standard pour **configurer des équipements réseau** avec des messages XML structurés, plus fiables qu'une lecture d'écran.

## Analogie

Un formulaire à cases au lieu d'une conversation : la machine sait exactement quoi lire.

## En pratique

```yaml
# group_vars/routeurs.yml
ansible_connection: ansible.netcommon.netconf # XML sur SSH
ansible_network_os: junipernetworks.junos.junos
ansible_user: admin
```

## Pièges courants

- Le confondre avec une session SSH où l'on tape des commandes.
- Oublier de l'activer sur l'équipement avant de se connecter.

## À retenir

- XML sur SSH, port 830.
- Généralement sur SSH.
