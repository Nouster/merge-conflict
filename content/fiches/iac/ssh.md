---
mot: SSH
titre: SSH
niveau: 1
voir_aussi: [ANSIBLE, HOTE, INVENTAIRE, PING]
docs:
  - titre: Manuel d'OpenSSH (ssh)
    url: https://man.openbsd.org/ssh
defis:
  - affirmation: "On copie sa clé privée sur chaque machine à gérer."
    reponse: faux
    explication: "Seule la clé publique se partage ; la privée reste chez toi."
    phrase: "Envoyer sa clé privée à la machine : seule la clé publique (`.pub`) se partage."
  - affirmation: "Ansible utilise SSH pour se connecter aux machines."
    reponse: vrai
    explication: "C'est son seul canal, avec Python côté machine."
    phrase: "C'est le canal d'Ansible."
---

## Définition

**SSH** est un protocole de **connexion chiffrée** à une machine distante. C'est le canal qu'Ansible emploie pour envoyer ses modules, de préférence avec une **clé** plutôt qu'un mot de passe.

## Analogie

Un tunnel privé entre ton poste et la machine : personne ne peut écouter ce qui y passe.

## En pratique

```bash
ssh-keygen -t ed25519
ssh-copy-id ada@web1.example.com
ssh ada@web1.example.com
```

## Pièges courants

- Envoyer sa clé privée à la machine : seule la clé publique (`.pub`) se partage.
- Se connecter par mot de passe pour automatiser : une clé évite de le saisir sur chaque machine.

## À retenir

- Connexion chiffrée, port 22 par défaut.
- Clé publique sur la machine, clé privée chez toi.
- C'est le canal d'Ansible.
