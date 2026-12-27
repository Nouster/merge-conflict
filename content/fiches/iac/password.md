---
mot: PASSWORD
titre: "Password"
niveau: 1
voir_aussi: [VAULT, SSH, HASH]
docs:
  - titre: Documentation d'Ansible – Premier inventaire réseau
    url: https://docs.ansible.com/ansible/latest/network/getting_started/first_inventory.html
defis:
  - affirmation: "On peut committer un mot de passe en clair si le dépôt est privé."
    reponse: faux
    explication: "L'historique Git le garde et tous les lecteurs le voient."
    phrase: "L'écrire en clair dans le dépôt : l'historique le garde."
  - affirmation: "`--ask-pass` demande le mot de passe SSH au lancement."
    reponse: vrai
    explication: "Il n'est alors écrit nulle part."
    phrase: "`--ask-pass` évite de l'écrire."
---

## Définition

Un **password** est un **secret** qui prouve une identité. Ansible peut le demander au lancement ou le lire dans un coffre chiffré.

## Analogie

Le code d'une porte : on le tape à l'entrée, on ne l'affiche pas dessus.

## En pratique

```bash
ansible all -m ping --ask-pass                     # mot de passe SSH
ansible-playbook site.yml --ask-vault-pass         # ouvre le coffre
```

## Pièges courants

- L'écrire en clair dans le dépôt : l'historique le garde.
- L'afficher dans les journaux : ajoute `no_log: true`.

## À retenir

- Jamais en clair.
- `--ask-pass` évite de l'écrire.
