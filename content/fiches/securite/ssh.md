---
mot: SSH
titre: "SSH"
niveau: 1
voir_aussi: [PORT, KEY, ROOT]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Pour se connecter, on copie sa clé privée sur le serveur."
    reponse: faux
    explication: "Seule la clé publique y est déposée."
    phrase: "La clé privée ne quitte jamais votre machine."
  - affirmation: "L'authentification par clé résiste mieux aux essais de mots de passe."
    reponse: vrai
    explication: "Il n'y a pas de secret court à deviner."
    phrase: "La connexion par clé est préférable au mot de passe."
---

## Définition

**SSH** (Secure Shell) est un **protocole chiffré pour administrer une machine à distance**. Il permet une authentification par paire de clés.

## Analogie

Une ligne téléphonique privée et brouillée vers votre serveur.

## En pratique

```bash
# Créer une paire de clés puis se connecter
ssh-keygen -t ed25519
ssh alice@serveur.exemple.fr
```

## Pièges courants

- Envoyer sa clé privée par messagerie.
- Accepter sans vérifier l'empreinte d'un serveur qui a changé.

## À retenir

- La clé privée ne quitte jamais votre machine.
- La connexion par clé est préférable au mot de passe.
