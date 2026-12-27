---
mot: SSL
titre: SSL
niveau: 2
voir_aussi: [ENCRYPTION, CONNEXION, PASSWORD]
docs:
  - titre: Documentation PostgreSQL – TCP/IP et SSL
    url: https://www.postgresql.org/docs/current/ssl-tcp.html
defis:
  - affirmation: "« SSL est le protocole actuel de chiffrement de la connexion. »"
    reponse: faux
    explication: "Le protocole actuel est TLS ; SSL est un ancien nom resté d'usage."
    phrase: "Le protocole actuel s'appelle TLS ; SSL est un ancien nom resté d'usage."
  - affirmation: "« `sslmode=require` chiffre la connexion sans vérifier le certificat du serveur. »"
    reponse: vrai
    explication: "C'est verify-full qui vérifie aussi le certificat."
    phrase: "`sslmode=require` chiffre la connexion sans vérifier le certificat du serveur."
---

## Définition

**SSL** est l'ancien nom du protocole qui **chiffre la connexion** entre le client et le serveur de base. Le protocole actuel est **TLS**, mais le nom SSL reste très employé.

## Analogie

Une lettre sous enveloppe scellée : personne en chemin ne lit le contenu, mais l'enveloppe ne prouve pas l'identité de l'expéditeur.

## En pratique

```text
# PostgreSQL : connexion chiffrée
postgresql://ana@serveur.exemple/base?sslmode=require
```

## Pièges courants

- `sslmode=require` chiffre la connexion sans vérifier le certificat du serveur.
- Croire qu'activer SSL suffit : `verify-full` vérifie aussi l'identité du serveur.

## À retenir

- Le protocole actuel s'appelle TLS ; SSL est un ancien nom resté d'usage.
- Pour être sûr du serveur, préférer `verify-full`.
- Le chiffrement de la connexion ne protège pas les données stockées : voir ENCRYPTION.
