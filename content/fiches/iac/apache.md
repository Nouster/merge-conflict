---
mot: APACHE
titre: "Apache HTTP Server"
niveau: 1
voir_aussi: [SERVICE, APT]
docs:
  - titre: "Documentation du serveur Apache HTTP"
    url: https://httpd.apache.org/docs/2.4/
defis:
  - affirmation: "Le paquet d'Apache s'appelle `httpd` sur toutes les distributions."
    reponse: faux
    explication: "Sur Debian et Ubuntu, il s'appelle `apache2`."
    phrase: "Croire que le paquet porte partout le même nom : `apache2` sur Debian, `httpd` sur Red Hat."
  - affirmation: "Apache est un serveur web."
    reponse: vrai
    explication: "Il répond aux requêtes HTTP des navigateurs."
    phrase: "Apache sert des pages en HTTP."
---

## Définition

**Apache HTTP Server** est un **serveur web** libre et ancien : il reçoit les requêtes HTTP et renvoie les pages.

## Analogie

Le guichetier qui reçoit chaque demande et tend le bon document.

## En pratique

```yaml
- name: Installer Apache sur Debian
  ansible.builtin.apt:
    name: apache2
    state: present
```

## Pièges courants

- Croire que le paquet porte partout le même nom : `apache2` sur Debian, `httpd` sur Red Hat.
- Modifier sa configuration sans le recharger.

## À retenir

- Apache sert des pages en HTTP.
- Le nom du paquet dépend de la distribution.
