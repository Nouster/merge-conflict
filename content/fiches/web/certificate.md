---
mot: "CERTIFICATE"
titre: "Certificat TLS"
niveau: 3
voir_aussi: [PWA]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/TLS
defis:
  - reponse: vrai
    affirmation: "Le navigateur refuse la connexion si l'autorité du certificat n'est pas reconnue."
    explication: "La chaîne de confiance doit mener à une autorité connue."
    phrase: "Le navigateur refuse la connexion si l'autorité du certificat n'est pas reconnue."
  - reponse: faux
    affirmation: "Un certificat expiré n'a aucun effet tant que le site répond."
    explication: "Une date de validité dépassée déclenche une erreur côté navigateur."
    phrase: "Un certificat ne couvre que les noms de domaine listés dans son champ SAN."
---

## Définition

Un **certificat TLS** est un fichier X.509 qui lie une clé publique à un domaine, signé par une autorité de certification. Le navigateur le vérifie avant d'afficher le cadenas HTTPS.

## Analogie

C'est une carte d'identité du site, délivrée par un organisme que le navigateur connaît.

## En pratique

```bash
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates
```

## Pièges courants

- Un certificat expiré déclenche une erreur même si le site fonctionne.
- Un certificat valide pour un autre domaine ne couvre pas votre site.

## À retenir

- Le navigateur refuse la connexion si l'autorité du certificat n'est pas reconnue.
- Un certificat ne couvre que les noms de domaine listés dans son champ SAN.
