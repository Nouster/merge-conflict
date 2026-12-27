---
mot: REKEY
titre: "ansible-vault rekey"
niveau: 2
voir_aussi: [VAULT, SOPS, KMS]
docs:
  - titre: Documentation d'Ansible – Vault
    url: https://docs.ansible.com/ansible/latest/vault_guide/vault_encrypting_content.html
defis:
  - affirmation: "`rekey` renouvelle les secrets contenus dans le fichier."
    reponse: faux
    explication: "Seul le mot de passe du coffre change."
    phrase: "Croire qu'après `rekey` un secret fuité est à nouveau sûr."
  - affirmation: "`rekey` demande l'ancien mot de passe puis le nouveau."
    reponse: vrai
    explication: "Il faut pouvoir déchiffrer pour rechiffrer."
    phrase: "Ancien puis nouveau mot de passe."
---

## Définition

**`ansible-vault rekey`** **change le mot de passe** d'un fichier chiffré, sans le laisser en clair sur le disque.

## Analogie

Changer la serrure d'un coffre sans toucher à son contenu.

## En pratique

```bash
ansible-vault rekey secrets.yml # ancien puis nouveau mot de passe
```

## Pièges courants

- Croire qu'après `rekey` un secret fuité est à nouveau sûr.
- Oublier de mettre à jour le mot de passe dans l'intégration continue.

## À retenir

- Ancien puis nouveau mot de passe.
- Le contenu ne change pas.
