---
mot: SSH
titre: "SSH"
niveau: 1
voir_aussi: [PAGES, SSL, APACHE]
docs:
  - titre: "www.openssh.com – SSH"
    url: https://www.openssh.com/manual.html
defis:
  - affirmation: "Seule la clé publique est copiée sur le serveur."
    reponse: vrai
    explication: "Une paire de clés remplace le mot de passe."
    phrase: "Session distante chiffrée."
  - affirmation: "On envoie sa clé privée à l'administrateur du serveur."
    reponse: faux
    explication: "Accepter un hôte sans vérifier ouvre la porte à une usurpation."
    phrase: "La clé privée ne se partage pas : seule la publique va sur le serveur."
---

## Définition

**SSH** ouvre une session chiffrée sur une machine distante. Une paire de clés remplace le mot de passe.

## Analogie

Un tunnel privé jusqu'au serveur.

## En pratique

```bash
ssh-keygen -t ed25519
ssh deploy@example.com
```

## Pièges courants

- La clé privée ne se partage pas : seule la publique va sur le serveur.
- Accepter un hôte sans vérifier ouvre la porte à une usurpation.

## À retenir

- Session distante chiffrée.
- Clés plutôt que mot de passe.
