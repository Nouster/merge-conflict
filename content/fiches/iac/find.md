---
mot: FIND
titre: Module find
niveau: 3
voir_aussi: [PYTHON, OMIT]
docs:
  - titre: "Documentation d'Ansible – find"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/find_module.html
defis:
  - affirmation: "Le module `find` supprime les fichiers qu'il trouve."
    reponse: faux
    explication: "Il renvoie seulement la liste ; la suppression demande une autre tâche."
    phrase: "`find` liste, il ne supprime pas."
  - affirmation: "Le résultat de `find` se récupère avec `register`."
    reponse: vrai
    explication: "La liste des fichiers est dans `files`."
    phrase: "On enregistre le résultat, puis on boucle sur `files`."
---

## Définition

**find** recherche des fichiers sur la cible selon des critères (âge, taille, motif) et **renvoie la liste**, sans lancer de commande shell.

## Analogie

Un bibliothécaire qui dresse la liste des livres jamais rendus, sans les jeter lui-même.

## En pratique

```yaml
- ansible.builtin.find:
    paths: /var/log/app
    age: 7d   # plus vieux que 7 jours
  register: vieux
- ansible.builtin.file:
    path: "{{ item.path }}"
    state: absent
  loop: "{{ vieux.files }}"
```

## Pièges courants

- Croire qu'il descend dans les sous-dossiers par défaut : il faut `recurse: true`.
- Le remplacer par `shell: find`, moins fiable à relire.

## À retenir

- `find` liste, il ne supprime pas.
- On enregistre le résultat, puis on boucle sur `files`.
