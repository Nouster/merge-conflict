---
mot: DEST
titre: "dest"
niveau: 1
voir_aussi: [APT, STAT, YAML]
docs:
  - titre: "Documentation d'Ansible – Module copy"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/copy_module.html
defis:
  - affirmation: "`dest` désigne le fichier à lire sur la machine de contrôle."
    reponse: faux
    explication: "C'est `src` qui désigne le départ ; `dest` est l'arrivée sur la cible."
    phrase: "Inverser `src` et `dest` : le premier est le départ, le second l'arrivée."
  - affirmation: "Avec `copy`, `dest` est un chemin sur la machine cible."
    reponse: vrai
    explication: "C'est là que le fichier est écrit."
    phrase: "`dest` est le chemin d'arrivée sur la cible."
---

## Définition

**`dest`** est le paramètre qui donne le **chemin d'arrivée** d'un fichier sur la machine cible. Des modules comme `copy` ou `template` l'exigent.

## Analogie

L'adresse écrite sur un colis : elle dit où il doit arriver.

## En pratique

```yaml
- name: Copier la configuration
  ansible.builtin.copy:
    src: app.conf
    dest: /etc/app.conf  # arrivée sur la cible
```

## Pièges courants

- Inverser `src` et `dest` : le premier est le départ, le second l'arrivée.
- Oublier qu'un `dest` existant est remplacé si le contenu diffère.

## À retenir

- `dest` est le chemin d'arrivée sur la cible.
- `src` au départ, `dest` à l'arrivée.
