---
mot: COLLECTION
titre: Collection
niveau: 2
voir_aussi: [MODULE, GALAXY, ROLE]
docs:
  - titre: Documentation d'Ansible – Les collections
    url: https://docs.ansible.com/ansible/latest/collections_guide/index.html
defis:
  - affirmation: "Toutes les collections sont installées avec Ansible."
    reponse: faux
    explication: "Seule `ansible.builtin` l'est : les autres s'installent à part."
    phrase: "Oublier d'installer la collection : le module est introuvable et le play échoue."
  - affirmation: "`ansible.builtin` est la collection livrée avec Ansible."
    reponse: vrai
    explication: "Les autres se récupèrent avec `ansible-galaxy`."
    phrase: "`ansible.builtin` est livrée avec Ansible."
---

## Définition

Une **collection** est un paquet distribuable qui regroupe des **modules**, des plugins et parfois des rôles. Son nom suit la forme `espace.nom` : `ansible.builtin`, `community.general`. Le **nom complet** d'un module est `collection.module`.

## Analogie

Un rayon de bricolage : chaque marque (collection) vend ses propres outils (modules), avec son nom sur l'étiquette.

## En pratique

```yaml
- name: Créer un utilisateur
  ansible.builtin.user:
    name: ada
- name: Autoriser SSH dans le pare-feu
  community.general.ufw:
    rule: allow
    port: "22"
```

## Pièges courants

- Oublier d'installer la collection : le module est introuvable et le play échoue.
- Utiliser le nom court (`copy`) : le nom complet (`ansible.builtin.copy`) évite toute ambiguïté.

## À retenir

- Paquet de modules et plugins, nommé `espace.nom`.
- `ansible.builtin` est livrée avec Ansible.
- Les autres s'installent avec `ansible-galaxy collection install`.
