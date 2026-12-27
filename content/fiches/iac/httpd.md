---
mot: HTTPD
titre: "httpd"
niveau: 1
voir_aussi: [APT, WHEN, FACTS]
docs:
  - titre: Documentation d'Ansible – Handlers
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_handlers.html
defis:
  - affirmation: "Le paquet Apache s'appelle `httpd` sur toutes les distributions."
    reponse: faux
    explication: "Debian et Ubuntu le nomment `apache2`."
    phrase: "Réutiliser le nom sur Debian : le paquet y est `apache2`."
  - affirmation: "Chez Red Hat, le service Apache s'appelle aussi `httpd`."
    reponse: vrai
    explication: "Paquet et service portent le même nom."
    phrase: "Chez Red Hat : paquet et service `httpd`."
---

## Définition

**`httpd`** est le nom du **serveur web Apache** chez Red Hat et ses cousines, pour le paquet comme pour le service.

## Analogie

Le même produit vendu sous deux noms selon le pays.

## En pratique

```yaml
- name: installer Apache sur Red Hat
  ansible.builtin.dnf:
    name: httpd  # apache2 sur Debian
    state: present
```

## Pièges courants

- Réutiliser le nom sur Debian : le paquet y est `apache2`.
- Installer sans démarrer le service.

## À retenir

- Apache côté Red Hat.
- Chez Red Hat : paquet et service `httpd`.
