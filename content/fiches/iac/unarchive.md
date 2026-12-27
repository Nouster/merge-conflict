---
mot: UNARCHIVE
titre: "Module unarchive"
niveau: 2
voir_aussi: [MODULE, FILES, IDEMPOTENCE]
docs:
  - titre: "Ansible – module unarchive"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/unarchive_module.html
defis:
  - affirmation: "Par défaut, `unarchive` cherche l'archive sur la machine cible."
    reponse: faux
    explication: "Elle est cherchée sur le contrôleur."
    phrase: "Viser un dossier de destination qui n'existe pas."
  - affirmation: "`unarchive` peut copier puis décompresser une archive en une tâche."
    reponse: vrai
    explication: "Inutile d'ajouter une tâche `copy`."
    phrase: "Il décompresse sur la cible."
---

## Définition

Le module **`unarchive`** **décompresse une archive sur la cible**, en la copiant d'abord depuis le contrôleur si besoin.

## Analogie

Un déménageur qui apporte le carton et le vide sur place.

## En pratique

```yaml
- ansible.builtin.unarchive:
    src: app.tar.gz     # sur le contrôleur
    dest: /opt/app      # doit exister
```

## Pièges courants

- Viser un dossier de destination qui n'existe pas.
- Le confondre avec `archive`, qui compresse.

## À retenir

- Il décompresse sur la cible.
- `remote_src` pour un fichier distant.
