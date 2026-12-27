---
mot: SRC
titre: src
niveau: 1
voir_aussi: [LINEINFILE, FICHIER, TEMPLATES]
docs:
  - titre: Documentation d'Ansible – Module copy
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/copy_module.html
defis:
  - affirmation: "Par défaut, le `src` du module copy désigne un fichier déjà présent sur la machine gérée."
    reponse: faux
    explication: "Il est lu sur la machine de contrôle."
    phrase: "Chercher le `src` de `copy` sur la cible : il est lu sur ton poste, sauf `remote_src: true`."
  - affirmation: "`src` désigne la source et `dest` la destination."
    reponse: vrai
    explication: "Ce sont les deux chemins d'une copie."
    phrase: "`src` est l'origine, `dest` l'arrivée."
---

## Définition

**`src`** est le paramètre qui indique **le fichier à copier**. Son voisin **`dest`** indique où le déposer sur la machine gérée.

## Analogie

L'adresse de l'expéditeur et celle du destinataire sur un colis.

## En pratique

```yaml
- ansible.builtin.copy:
    src: app.conf        # sur ton poste
    dest: /etc/app.conf  # sur la cible
```

## Pièges courants

- Chercher le `src` de `copy` sur la cible : il est lu sur ton poste, sauf `remote_src: true`.
- Inverser `src` et `dest`.

## À retenir

- `src` est l'origine, `dest` l'arrivée.
- `remote_src: true` lit la source sur la cible.
