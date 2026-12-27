---
mot: DOC
titre: "ansible-doc"
niveau: 1
voir_aussi: [ANSIBLE, APT, SERVICE]
docs:
  - titre: "Documentation d'Ansible – ansible-doc"
    url: https://docs.ansible.com/ansible/latest/cli/ansible-doc.html
defis:
  - affirmation: "`ansible-doc` exécute un module sur les machines."
    reponse: faux
    explication: "Elle affiche seulement son aide, sans rien exécuter."
    phrase: "Croire qu'`ansible-doc` exécute le module : il ne fait qu'afficher son aide."
  - affirmation: "`ansible-doc apt` affiche les paramètres du module `apt`."
    reponse: vrai
    explication: "L'aide s'affiche dans le terminal, sans connexion à une machine."
    phrase: "`ansible-doc <module>` affiche l'aide d'un module."
---

## Définition

**`ansible-doc`** affiche dans le terminal **la notice d'un module** : ses paramètres et des exemples. Elle correspond à la version installée.

## Analogie

Le mode d'emploi rangé dans la boîte à outils, à portée de main.

## En pratique

```bash
ansible-doc apt     # paramètres et exemples
ansible-doc -l      # liste des modules
```

## Pièges courants

- Croire qu'`ansible-doc` exécute le module : il ne fait qu'afficher son aide.
- Copier un paramètre trouvé en ligne qui n'existe pas dans la version installée.

## À retenir

- `ansible-doc <module>` affiche l'aide d'un module.
- `-l` liste les modules disponibles.
