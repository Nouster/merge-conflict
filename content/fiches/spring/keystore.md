---
mot: KEYSTORE
titre: "Keystore"
niveau: 3
voir_aussi: ["SIGNATURE", "CONSENT"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un keystore peut contenir les clés et certificats TLS d'un serveur."
    reponse: vrai
    explication: "Il sert à activer HTTPS."
    phrase: "Clés et certificats TLS"
  - affirmation: "HTTPS fonctionne sans aucun certificat ni clé."
    reponse: faux
    explication: "Un certificat est nécessaire côté serveur."
    phrase: "Un keystore contient les mots de passe en clair"
---

## Définition

Fichier qui stocke les **clés et certificats** TLS d'un serveur, protégé par mot de passe.

## Analogie

Comme un trousseau de clés protégé par un code, rangé dans un coffre.

## En pratique

```properties
server.ssl.key-store=classpath:app.p12
server.ssl.key-store-type=PKCS12
```

## Pièges courants

- Un keystore contient les mots de passe en clair
- Le HTTPS n'a pas besoin de certificat

## À retenir

- Clés et certificats TLS
- Format PKCS12 conseillé
