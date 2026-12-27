---
mot: HTTPAPI
titre: Connexion httpapi
niveau: 3
voir_aussi: [ANSIBLE, SSH, COLLECTION, INVENTAIRE]
docs:
  - titre: Documentation Ansible – Plugin httpapi
    url: https://docs.ansible.com/ansible/latest/collections/ansible/netcommon/httpapi_connection.html
defis:
  - affirmation: "La connexion `httpapi` passe par SSH."
    reponse: faux
    explication: "Elle envoie des requêtes HTTP ou HTTPS à l'API de l'équipement."
    phrase: "La traiter comme du SSH : elle parle HTTP à l'API de l'équipement."
  - affirmation: "`ansible_network_os` indique quel plugin `httpapi` charger."
    reponse: vrai
    explication: "Chaque plateforme a sa façon de parler."
    phrase: "La plateforme choisit le plugin."
---

## Définition

**`httpapi`** est une **connexion** d'Ansible qui pilote un équipement réseau par son **API web** au lieu d'une session en ligne de commande.

## Analogie

Passer commande par le guichet en ligne plutôt qu'au comptoir.

## En pratique

```ini
[switches:vars]
ansible_connection=ansible.netcommon.httpapi
ansible_network_os=arista.eos.eos
ansible_httpapi_use_ssl=true
```

## Pièges courants

- La traiter comme du SSH : elle parle HTTP à l'API de l'équipement.
- Oublier d'activer l'API sur l'équipement avant de lancer le playbook.

## À retenir

- La plateforme choisit le plugin.
- Préciser `ansible_network_os`.
