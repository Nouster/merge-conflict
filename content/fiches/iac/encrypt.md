---
mot: ENCRYPT
titre: "ansible-vault encrypt"
niveau: 2
voir_aussi: [VAULT, SENSITIVE]
docs:
  - titre: "Ansible – chiffrer avec Vault"
    url: https://docs.ansible.com/ansible/latest/vault_guide/vault_encrypting_content.html
defis:
  - affirmation: "`ansible-vault encrypt` change le mot de passe d'un fichier déjà chiffré."
    reponse: faux
    explication: "C'est le rôle de `rekey`."
    phrase: "Committer le fichier avant de le chiffrer : le secret reste dans l'historique."
  - affirmation: "Un fichier chiffré par Vault peut être versionné dans Git."
    reponse: vrai
    explication: "Seul le contenu chiffré est stocké."
    phrase: "pour garder des secrets à côté du code"
---

## Définition

**`ansible-vault encrypt`** **chiffre un fichier existant**, pour garder des secrets à côté du code. Ansible le déchiffre à l'exécution.

## Analogie

Ranger un document dans un coffre : il reste dans le bureau, mais illisible sans la clé.

## En pratique

```bash
ansible-vault encrypt secrets.yml   # chiffre sur place
ansible-playbook site.yml --ask-vault-pass
```

## Pièges courants

- Committer le fichier avant de le chiffrer : le secret reste dans l'historique.
- Versionner le mot de passe du coffre avec le dépôt.

## À retenir

- `encrypt` chiffre, `decrypt` déchiffre.
- `rekey` change le mot de passe.
