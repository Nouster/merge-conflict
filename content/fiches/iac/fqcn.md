---
mot: FQCN
titre: FQCN
niveau: 2
voir_aussi: [INCLUDE, COMBINE]
docs:
  - titre: Documentation d'Ansible – Utiliser les collections
    url: https://docs.ansible.com/ansible/latest/collections_guide/collections_using_playbooks.html
defis:
  - affirmation: "Un FQCN ne contient que le nom du module."
    reponse: faux
    explication: "Il comprend l'espace de noms, la collection et le module."
    phrase: "Le réduire au nom court : il manque l'espace de noms et la collection."
  - affirmation: "ansible.builtin.copy est un FQCN."
    reponse: vrai
    explication: "Il désigne sans ambiguïté le module copy intégré."
    phrase: "Le nom complet lève toute ambiguïté."
---

## Définition

Le **FQCN** (*Fully Qualified Collection Name*) est le **nom complet** d'un module : espace de noms, collection, module. Il indique sans ambiguïté lequel appeler.

## Analogie

Une adresse complète avec ville et rue, au lieu du seul prénom.

## En pratique

```yaml
- name: Copier la configuration
  ansible.builtin.copy:   # nom complet
    src: app.conf
    dest: /etc/app.conf
```

## Pièges courants

- Le réduire au nom court : il manque l'espace de noms et la collection.
- Oublier d'installer la collection : le nom complet ne suffit pas.

## À retenir

- Le nom complet lève toute ambiguïté.
- Recommandé dans les playbooks.
