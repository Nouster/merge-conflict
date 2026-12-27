---
mot: STAT
titre: "Module stat"
niveau: 1
voir_aussi: [WHEN, FILES, FACTS]
docs:
  - titre: "Documentation d'Ansible – Module stat"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/stat_module.html
defis:
  - affirmation: "`stat` échoue quand le fichier n'existe pas."
    reponse: faux
    explication: "Il réussit et renvoie `stat.exists` à faux."
    phrase: "Attendre une erreur si le fichier manque : il faut tester `stat.exists`."
  - affirmation: "`stat` ne modifie pas le fichier."
    reponse: vrai
    explication: "Il se contente de lire ses informations."
    phrase: "`stat` lit les informations d'un fichier sans le modifier."
---

## Définition

Le module **`stat`** **renvoie les informations d'un fichier** : existence, taille, droits. On les garde avec `register`.

## Analogie

Regarder l'étiquette d'un carton sans l'ouvrir.

## En pratique

```yaml
- ansible.builtin.stat:
    path: /etc/app.conf
  register: conf
- ansible.builtin.debug:
    msg: absent
  when: not conf.stat.exists
```

## Pièges courants

- Attendre une erreur si le fichier manque : il faut tester `stat.exists`.
- Oublier `register` : le résultat n'est pas réutilisable.

## À retenir

- `stat` lit les informations d'un fichier sans le modifier.
- On combine avec `register` et `when`.
