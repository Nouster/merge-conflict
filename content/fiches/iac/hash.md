---
mot: HASH
titre: "Hash"
niveau: 1
voir_aussi: [PASSWORD, SHADOW, VAULT]
docs:
  - titre: Documentation d'Ansible – Filtres
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_filters.html
defis:
  - affirmation: "Un hash se déchiffre avec la bonne clé."
    reponse: faux
    explication: "Il est à sens unique : aucune clé ne redonne la valeur."
    phrase: "Le confondre avec un chiffrement : une empreinte ne se déchiffre pas."
  - affirmation: "La même valeur, hachée de la même façon, donne la même empreinte."
    reponse: vrai
    explication: "C'est ce qui permet de vérifier sans connaître l'original."
    phrase: "Même entrée, même empreinte."
---

## Définition

Un **hash** est une **empreinte à sens unique** d'une valeur. Il permet de vérifier qu'une valeur est la bonne **sans la conserver en clair**.

## Analogie

Une empreinte digitale : elle identifie une personne, mais ne permet pas de la reconstruire.

## En pratique

```yaml
- name: afficher une empreinte
  ansible.builtin.debug:
    msg: "{{ 'secret' | hash('sha256') }}"  # sens unique
```

## Pièges courants

- Le confondre avec un chiffrement : une empreinte ne se déchiffre pas.
- Utiliser `hash` pour un mot de passe Linux : préfère `password_hash`, qui ajoute un sel.

## À retenir

- Sens unique.
- Même entrée, même empreinte.
