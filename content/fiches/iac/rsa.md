---
mot: RSA
titre: RSA
niveau: 1
voir_aussi: [SSH, TLS, CHMOD]
docs:
  - titre: Manuel d'OpenSSH – ssh-keygen
    url: https://man.openbsd.org/ssh-keygen
defis:
  - affirmation: "Avec RSA, on copie la clé privée sur le serveur auquel on veut se connecter."
    reponse: faux
    explication: "Seule la clé publique est déposée."
    phrase: "Envoyer sa clé privée au serveur : seule la clé publique doit y aller."
  - affirmation: "RSA repose sur une paire : une clé publique et une clé privée."
    reponse: vrai
    explication: "C'est de la cryptographie asymétrique."
    phrase: "Une clé publique à partager, une privée à garder."
---

## Définition

**RSA** est un algorithme de **cryptographie asymétrique** : une **clé publique** qu'on distribue et une **clé privée** qu'on garde. SSH s'en sert pour prouver une identité.

## Analogie

Un cadenas qu'on donne à tous, mais dont on garde la seule clé.

## En pratique

```bash
# crée cle (privée) et cle.pub (publique)
ssh-keygen -t rsa -b 4096 -f cle
```

## Pièges courants

- Envoyer sa clé privée au serveur : seule la clé publique doit y aller.
- Choisir une clé trop courte : préférer 3072 bits ou plus.

## À retenir

- Une clé publique à partager, une privée à garder.
- Ed25519 est une alternative plus moderne.
