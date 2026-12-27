---
mot: HTTPS
titre: "HTTPS"
niveau: 2
voir_aussi: ["TLS", "COOKIE"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "HTTPS chiffre les échanges entre le client et le serveur."
    reponse: vrai
    explication: "Le trafic est illisible pour un intermédiaire sur le réseau."
    phrase: "Le certificat prouve l'identité du serveur."
  - affirmation: "HTTPS rend l'application immunisée contre les injections."
    reponse: faux
    explication: "Il protège le transport, pas le code de l'application."
    phrase: "Un certificat expiré fait échouer la connexion chiffrée."
---

## Définition

Version de **HTTP chiffrée** avec **TLS**, qui protège les échanges entre le navigateur et le serveur.

## Analogie

Comme envoyer un courrier sous enveloppe scellée plutôt qu'en carte postale.

## En pratique

```properties
server.ssl.key-store=classpath:keystore.p12 # certificat du serveur
server.port=8443
```

## Pièges courants

- Un certificat expiré fait échouer la connexion chiffrée.
- Le chiffrement ne protège pas des failles de l'application elle-même.

## À retenir

- Le certificat prouve l'identité du serveur.
- Les échanges sont chiffrés de bout en bout.
