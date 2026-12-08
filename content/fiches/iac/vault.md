---
mot: VAULT
titre: Vault
niveau: 2
voir_aussi: [PLAYBOOK, ROLE, INVENTAIRE]
docs:
  - titre: Documentation d'Ansible – Vault
    url: https://docs.ansible.com/ansible/latest/vault_guide/index.html
defis:
  - affirmation: "Le mot de passe du coffre peut être commité à côté du fichier chiffré."
    reponse: faux
    explication: "Le chiffrement ne servirait plus à rien."
    phrase: "Commiter le mot de passe du coffre à côté du fichier chiffré : le chiffrement ne sert plus à rien."
  - affirmation: "Un fichier chiffré avec `ansible-vault` peut être commité dans Git."
    reponse: vrai
    explication: "Sans le mot de passe du coffre, il est illisible."
    phrase: "Le fichier chiffré se commite, pas le mot de passe."
---

## Définition

**Ansible Vault** **chiffre** des fichiers ou des valeurs (mots de passe, clés d'API) pour les ranger dans le dépôt sans les exposer. Au lancement, on fournit le **mot de passe du coffre** pour qu'Ansible les déchiffre.

## Analogie

Un coffre-fort dans le bureau : tout le monde le voit, seuls ceux qui ont la combinaison l'ouvrent.

## En pratique

```bash
ansible-vault create secrets.yml
ansible-vault edit secrets.yml
ansible-playbook site.yml --ask-vault-pass
```

## Pièges courants

- Commiter le mot de passe du coffre à côté du fichier chiffré : le chiffrement ne sert plus à rien.
- Afficher une valeur secrète avec `debug` : elle fuit dans les journaux (`no_log: true` la masque).

## À retenir

- Chiffre des fichiers ou des valeurs (AES-256).
- Le fichier chiffré se commite, pas le mot de passe.
- `no_log: true` cache les secrets dans les journaux.
