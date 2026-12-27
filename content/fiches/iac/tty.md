---
mot: TTY
titre: TTY
niveau: 3
voir_aussi: [SSH, BECOME, PROMPT]
docs:
  - titre: Documentation Ansible – Configuration (pipelining)
    url: https://docs.ansible.com/ansible/latest/reference_appendices/config.html
defis:
  - affirmation: "Le pipelining d'Ansible fonctionne toujours, même si sudo exige un terminal."
    reponse: faux
    explication: "Avec `requiretty`, sudo refuse : il faut le désactiver."
    phrase: "Activer le pipelining en gardant `requiretty` : `sudo` refuse la commande."
  - affirmation: "Un TTY est un terminal, réel ou simulé."
    reponse: vrai
    explication: "Certains programmes exigent d'y être rattachés."
    phrase: "TTY : le terminal d'une session."
---

## Définition

Un **TTY** est un **terminal** rattaché à une session. Certaines configurations de `sudo` l'**exigent** (`requiretty`), ce qui gêne le pipelining d'Ansible.

## Analogie

Un guichet qui n'accepte que les demandes faites en personne, pas par courrier.

## En pratique

```ini
# ansible.cfg
[ssh_connection]
pipelining = True  # sudo ne doit pas exiger de terminal
```

## Pièges courants

- Activer le pipelining en gardant `requiretty` : `sudo` refuse la commande.
- Ne pas chercher la cause dans sudoers quand l'erreur parle de terminal.

## À retenir

- TTY : le terminal d'une session.
- Désactiver `requiretty` si nécessaire.
