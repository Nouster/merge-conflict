---
mot: MTLS
titre: "mTLS (TLS mutuel)"
niveau: 3
voir_aussi: [TLS, CERT]
docs:
  - titre: "RFC 8705 – OAuth 2.0 Mutual-TLS"
    url: https://www.rfc-editor.org/rfc/rfc8705
defis:
  - affirmation: "En mTLS, seul le serveur présente un certificat."
    reponse: faux
    explication: "Le client en présente un aussi."
    phrase: "En mTLS, les deux côtés s'authentifient."
  - affirmation: "Le mTLS est utile entre microservices."
    reponse: vrai
    explication: "Chaque service prouve son identité."
    phrase: "Le mTLS identifie les deux services."
---

## Définition

Le **mTLS** (*mutual TLS*) est un TLS où **le client et le serveur présentent chacun un certificat**. Le canal est chiffré et **les deux identités sont vérifiées**.

## Analogie

Deux agents qui se montrent mutuellement leur badge avant de parler.

## En pratique

```bash
curl --cacert ca.pem \
     --cert client.pem --key client.key \
     https://api.interne/commandes      # le client prouve aussi son identité
```

## Pièges courants

- Accepter n'importe quel certificat signé, sans vérifier à quel service il appartient.
- Oublier le renouvellement : un certificat expiré coupe tout.

## À retenir

- En mTLS, les deux côtés s'authentifient.
- Le mTLS identifie les deux services.
- Deux certificats, deux identités vérifiées.
