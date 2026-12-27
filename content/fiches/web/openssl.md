---
mot: OPENSSL
titre: "Bibliothèque et outil TLS"
niveau: 3
voir_aussi: [TUNNEL]
docs:
  - titre: "Documentation OpenSSL"
    url: https://docs.openssl.org/
defis:
  - affirmation: "OpenSSL est une bibliothèque de cryptographie et de TLS, avec un outil en ligne de commande."
    reponse: vrai
    explication: "Le texte de la fiche le dit : OpenSSL est une bibliothèque de cryptographie et de TLS, avec un outil en ligne de commande."
    phrase: "OpenSSL est une bibliothèque de cryptographie et de TLS, avec un outil en ligne de commande."
  - affirmation: "OpenSSL est un navigateur web qui affiche les certificats."
    reponse: faux
    explication: "C'est une bibliothèque de cryptographie et de TLS, avec un outil de ligne de commande."
    phrase: "Confondre OpenSSL et le protocole TLS : OpenSSL implémente TLS, il n'en est pas le protocole."
---

## Définition

**OpenSSL** est une bibliothèque de cryptographie et de TLS, livrée avec un outil en ligne de commande. Sa sous-commande `s_client` ouvre une connexion TLS et affiche le certificat présenté par le serveur.

## Analogie

Une trousse à outils de l'électricien : plusieurs instruments, à utiliser selon le besoin.

## En pratique

```bash
openssl s_client -connect exemple.fr:443 -servername exemple.fr < /dev/null
openssl x509 -noout -dates -in certificat.pem
```

## Pièges courants

- Lire le certificat sans vérifier sa date d'expiration ni le nom d'hôte : une connexion qui s'ouvre ne prouve pas un certificat valide.
- Confondre OpenSSL et le protocole TLS : OpenSSL implémente TLS, il n'en est pas le protocole.

## À retenir

- OpenSSL est une bibliothèque de cryptographie et de TLS, avec un outil en ligne de commande.
- La commande `s_client` ouvre une connexion TLS et montre le certificat du serveur.
