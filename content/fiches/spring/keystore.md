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
    phrase: "Laisser le certificat expirer : les clients refusent la connexion HTTPS."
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

- Le mettre dans Git : il contient la clé privée.
- Laisser le certificat expirer : les clients refusent la connexion HTTPS.

## À retenir

- Clés et certificats TLS
- Format PKCS12 conseillé
