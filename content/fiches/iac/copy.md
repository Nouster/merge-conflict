---
mot: COPY
titre: "Le module copy"
niveau: 1
voir_aussi: [TEMPLATES, FILES, MODE]
docs:
  - titre: "Ansible – Module copy"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/copy_module.html
defis:
  - affirmation: "`copy` remplace les variables Jinja du fichier source."
    reponse: faux
    explication: "Il copie le fichier tel quel ; `template` interprète Jinja."
    phrase: "Utiliser `copy` pour un fichier à variables : il faut `template`."
  - affirmation: "`copy` envoie un fichier du poste de contrôle vers la machine gérée."
    reponse: vrai
    explication: "C'est son sens par défaut ; `fetch` fait le trajet inverse."
    phrase: "`copy` envoie vers les machines gérées."
---

## Définition

Le module **copy** **envoie un fichier** vers les machines gérées. Il ne le réécrit que si le contenu diffère.

## Analogie

Distribuer la même photocopie à chaque bureau.

## En pratique

```yaml
- ansible.builtin.copy:
    src: motd
    dest: /etc/motd # fichier sur la cible
```

## Pièges courants

- Utiliser `copy` pour un fichier à variables : il faut `template`.
- Le confondre avec `fetch`, qui rapatrie un fichier.

## À retenir

- `copy` envoie vers les machines gérées.
- Aucun rendu Jinja du fichier source.
