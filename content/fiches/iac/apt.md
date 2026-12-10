---
mot: APT
titre: Module apt
niveau: 1
voir_aussi: [MODULE, PRESENT, ABSENT]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.apt
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/apt_module.html
defis:
  - affirmation: "Le module apt fonctionne sur Rocky Linux."
    reponse: faux
    explication: "Il est fait pour Debian et Ubuntu."
    phrase: "L'utiliser sur une distribution Red Hat : il faut alors `dnf`, ou le module générique `package`."
  - affirmation: "Avec `update_cache: true`, il rafraîchit la liste des paquets avant d'installer."
    reponse: vrai
    explication: "Comme `apt update`."
    phrase: "`update_cache: true` rafraîchit la liste des paquets."
---

## Définition

Le module **apt** installe, met à jour ou retire des **paquets** sur Debian et Ubuntu. On dit l'état voulu avec `state` : `present`, `absent` ou `latest`.

## Analogie

Un magasinier qui va chercher la bonne pièce au bon rayon.

## En pratique

```yaml
- name: nginx est installé
  ansible.builtin.apt:
    name: nginx
    state: present
    update_cache: true
```

## Pièges courants

- L'utiliser sur une distribution Red Hat : il faut alors `dnf`, ou le module générique `package`.
- Mettre `state: latest` partout : chaque lancement peut changer de version sans prévenir.

## À retenir

- apt gère les paquets de Debian et Ubuntu.
- `update_cache: true` rafraîchit la liste des paquets.
