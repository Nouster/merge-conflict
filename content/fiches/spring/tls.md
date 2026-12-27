---
mot: TLS
titre: "TLS"
niveau: 2
voir_aussi: ["HTTPS", "IDP"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Le certificat TLS prouve l'identité du serveur au client."
    reponse: vrai
    explication: "Le client vérifie la signature du certificat."
    phrase: "TLS chiffre le transport."
  - affirmation: "TLS chiffre les données stockées dans la base."
    reponse: faux
    explication: "Il protège seulement les échanges réseau."
    phrase: "TLS n'est pas la même chose que son ancêtre SSL, désormais obsolète."
---

## Définition

Protocole de **chiffrement** des échanges réseau, qui succède à **SSL** et s'appuie sur des **certificats**.

## Analogie

Comme un tunnel blindé entre deux bâtiments, dont l'entrée est contrôlée.

## En pratique

```properties
server.ssl.enabled-protocols=TLSv1.3 # version récente du protocole
```

## Pièges courants

- TLS n'est pas la même chose que son ancêtre SSL, désormais obsolète.
- Activer TLS ne protège pas les données stockées.

## À retenir

- TLS chiffre le transport.
- Un certificat valide prouve l'identité du serveur.
