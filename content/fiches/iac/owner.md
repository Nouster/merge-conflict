---
mot: OWNER
titre: owner (propriétaire)
niveau: 1
voir_aussi: [CHOWN, SUDO, COMPTE]
docs:
  - titre: Documentation d'Ansible – Module copy
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/copy_module.html
defis:
  - affirmation: "Le paramètre owner crée l'utilisateur s'il n'existe pas."
    reponse: faux
    explication: "Il attribue seulement le fichier ; le compte doit déjà exister."
    phrase: "Croire qu'owner crée le compte : il faut le créer avant, avec le module user."
  - affirmation: "owner désigne l'utilisateur propriétaire du fichier."
    reponse: vrai
    explication: "C'est l'équivalent déclaratif de chown."
    phrase: "owner dit à qui appartient le fichier."
---

## Définition

**owner** est le paramètre des modules de fichiers (`copy`, `template`, `file`) qui fixe **l'utilisateur propriétaire**. Ansible ne le change que s'il diffère.

## Analogie

L'étiquette au nom de quelqu'un sur un casier.

## En pratique

```yaml
- ansible.builtin.copy:
    src: index.html
    dest: /var/www/index.html
    owner: www-data   # propriétaire du fichier
    group: www-data
    mode: '0644'
```

## Pièges courants

- Croire qu'owner crée le compte : il faut le créer avant, avec le module user.
- Confondre `owner` (utilisateur) et `group` (groupe).

## À retenir

- owner dit à qui appartient le fichier.
- C'est le `chown` déclaratif.
