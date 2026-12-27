---
mot: TLS
titre: TLS
niveau: 1
voir_aussi: [SECURE, PROTOCOL, HOST]
docs:
  - titre: "MDN – Glossaire : TLS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/TLS
defis:
  - affirmation: "SSL est l'ancêtre de TLS, et ses versions sont aujourd'hui obsolètes."
    reponse: vrai
    explication: "TLS a succédé à SSL ; les versions SSL ne sont plus sûres."
    phrase: "Confondre TLS et SSL : SSL est l'ancêtre, obsolète et à ne plus utiliser."
  - affirmation: "Le cadenas de HTTPS garantit que le site lui-même est honnête."
    reponse: faux
    explication: "Le cadenas garantit le chiffrement et l'identité du domaine, pas la bonne foi du site."
    phrase: "Croire que le cadenas garantit un site honnête : il prouve le chiffrement et le domaine, pas la bonne foi du site."
---

## Définition

**TLS** (Transport Layer Security) chiffre les échanges entre client et serveur et vérifie l'identité du serveur grâce à un certificat. C'est lui qui met le cadenas de **HTTPS**.

## Analogie

Un courrier scellé dans une enveloppe opaque, dont seul le destinataire a la clé.

## En pratique

```bash
# Vérifier le certificat et la version TLS négociée
openssl s_client -connect exemple.fr:443 -tls1_3
```

## Pièges courants

- Confondre TLS et SSL : SSL est l'ancêtre, obsolète et à ne plus utiliser.
- Croire que le cadenas garantit un site honnête : il prouve le chiffrement et le domaine, pas la bonne foi du site.

## À retenir

- TLS chiffre la connexion et authentifie le serveur.
- SSL est son ancêtre, aujourd'hui obsolète.
