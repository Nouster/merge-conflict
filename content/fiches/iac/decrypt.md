---
mot: DECRYPT
titre: ansible-vault decrypt
niveau: 3
voir_aussi: [PROMPT, LOG]
docs:
  - titre: "Documentation d'Ansible – Vault"
    url: https://docs.ansible.com/ansible/latest/vault_guide/vault_encrypting_content.html
defis:
  - affirmation: "`ansible-vault decrypt` ne fait qu'afficher le contenu à l'écran."
    reponse: faux
    explication: "Il réécrit le fichier en clair ; pour afficher, c'est `view`."
    phrase: "`decrypt` écrit en clair, `view` affiche."
  - affirmation: "Un playbook peut lire un fichier chiffré sans le déchiffrer sur le disque."
    reponse: vrai
    explication: "On fournit le mot de passe au lancement."
    phrase: "Avec `--ask-vault-pass`, le fichier reste chiffré."
---

## Définition

**decrypt** est la sous-commande d'Ansible Vault qui **remet un fichier en clair** sur le disque, à l'aide du mot de passe.

## Analogie

Ouvrir un coffre et poser son contenu sur la table : pratique, mais visible de tous.

## En pratique

```bash
ansible-vault view secrets.yml      # lire seulement
ansible-vault decrypt secrets.yml   # réécrit en clair
ansible-vault encrypt secrets.yml   # à refaire avant de valider
```

## Pièges courants

- Valider dans Git le fichier resté en clair.
- Le confondre avec `rekey`, qui change le mot de passe.

## À retenir

- `decrypt` écrit en clair, `view` affiche.
- Avec `--ask-vault-pass`, le fichier reste chiffré.
