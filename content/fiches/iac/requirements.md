---
mot: REQUIREMENTS
titre: requirements.yml
niveau: 2
voir_aussi: [GALAXY, COLLECTION, ROLE]
docs:
  - titre: Documentation d'Ansible – Installer depuis un fichier requirements
    url: https://docs.ansible.com/ansible/latest/galaxy/user_guide.html#installing-roles-and-collections-from-the-same-requirements-yml-file
defis:
  - affirmation: "requirements.yml ne peut lister que des rôles."
    reponse: faux
    explication: "Aussi des collections."
    phrase: "Ne pas fixer les versions : une mise à jour casse le projet sans prévenir."
  - affirmation: "Fixer les versions dans requirements.yml rend l'installation reproductible."
    reponse: vrai
    explication: "Comme un fichier de verrou."
    phrase: "Les versions fixées rendent l'installation reproductible."
---

## Définition

**requirements.yml** liste les **rôles et collections** dont un projet a besoin, avec leurs versions. Une seule commande les installe, sur un poste comme en intégration continue.

## Analogie

La liste des ingrédients en tête de recette.

## En pratique

```yaml
collections:
  - name: community.general
    version: "9.0.0"
roles:
  - name: geerlingguy.nginx
    version: "3.2.0"
```

## Pièges courants

- Ne pas fixer les versions : une mise à jour casse le projet sans prévenir.
- Oublier de l'installer en CI : les rôles manquent.

## À retenir

- requirements.yml liste rôles et collections.
- Les versions fixées rendent l'installation reproductible.
