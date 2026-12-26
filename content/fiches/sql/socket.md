---
mot: SOCKET
titre: SOCKET
niveau: 2
voir_aussi: [CONNECTION, PORT]
docs:
  - titre: Documentation PostgreSQL – paramètres de connexion
    url: https://www.postgresql.org/docs/current/runtime-config-connection.html
defis:
  - affirmation: "Un socket Unix passe obligatoirement par une adresse IP."
    reponse: faux
    explication: "Un socket Unix est un fichier local : il s'adresse par un chemin, pas par une IP."
    phrase: "Donner une adresse IP à un socket Unix : il s'adresse par un chemin de fichier."
  - affirmation: "Un socket Unix est un fichier local qui sert de point de communication."
    reponse: vrai
    explication: "Client et serveur se parlent sur la même machine, sans pile réseau TCP."
    phrase: "Un socket Unix est un fichier local qui sert de point de communication."
---

## Définition

**Un socket** est un point de communication entre deux programmes, ici le client et le serveur de base. Un socket Unix est un fichier local : il permet de se connecter sans passer par le réseau TCP, dans un dossier comme `/var/run/postgresql` ou `/tmp` selon l'installation.

## Analogie

Un guichet intérieur entre deux services d'un même bâtiment : pas besoin de sortir dans la rue pour se parler.

## En pratique

```text
# PostgreSQL : sans -h, psql utilise le socket Unix local (pas de TCP)
psql -U app -d merge
```

## Pièges courants

- Croire que la connexion par socket passe par le réseau : elle reste sur la machine.
- Donner une adresse IP à un socket Unix : il s'adresse par un chemin de fichier.

## À retenir

- Un socket Unix est un fichier local qui sert de point de communication.
- Il est plus rapide qu'une connexion TCP sur la même machine.
- Le dossier du socket se règle dans la configuration du serveur.
