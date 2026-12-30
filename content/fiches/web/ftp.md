---
mot: FTP
titre: FTP
niveau: 1
voir_aussi: [PROTOCOL, DOWNLOAD, SECURE]
docs:
  - titre: "MDN – Glossaire : FTP"
    url: https://developer.mozilla.org/en-US/docs/Glossary/FTP
defis:
  - affirmation: "FTP classique fait circuler les mots de passe en clair."
    reponse: vrai
    explication: "FTP n'est pas chiffré : identifiants et fichiers voyagent lisibles sur le réseau."
    phrase: "Envoyer un mot de passe par FTP classique : il circule en clair sur le réseau."
  - affirmation: "SFTP et FTP sont deux noms pour le même protocole."
    reponse: faux
    explication: "SFTP passe par SSH et chiffre les échanges ; ce n'est pas FTP."
    phrase: "Confondre FTP et SFTP : SFTP passe par SSH et chiffre les échanges, ce n'est pas la même chose que FTP."
---

## Définition

**FTP** (File Transfer Protocol) transfère des fichiers entre un client et un serveur. Il est ancien et envoie identifiants et données **en clair**, sans chiffrement : on préfère alors SFTP ou FTPS.

## Analogie

Un courrier sous enveloppe transparente : tout le monde peut lire ce qui passe.

## En pratique

```bash
# Connexion FTP interactive, sans chiffrement
ftp ftp.exemple.fr
```

## Pièges courants

- Envoyer un mot de passe par FTP classique : il circule en clair sur le réseau.
- Confondre FTP et SFTP : SFTP passe par SSH et chiffre les échanges, ce n'est pas la même chose que FTP.

## À retenir

- FTP transfère des fichiers, en clair.
- Préférez SFTP ou FTPS pour chiffrer.
