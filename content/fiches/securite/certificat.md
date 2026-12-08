---
mot: CERTIFICAT
titre: Certificat
niveau: 1
voir_aussi: [TLS, HTTPS]
docs:
  - titre: Let's Encrypt – Comment ça marche
    url: https://letsencrypt.org/fr/how-it-works/
defis:
  - affirmation: "Un certificat est valable sans limite de durée."
    reponse: faux
    explication: "Il expire : on l'automatise pour ne pas l'oublier."
    phrase: "Oublier de le renouveler : le site affiche une alerte et les clients refusent de se connecter."
  - affirmation: "Le navigateur fait confiance à un certificat parce qu'une autorité qu'il connaît l'a signé."
    reponse: vrai
    explication: "Il connaît une liste d'autorités de certification."
    phrase: "Signé par une autorité que le navigateur connaît."
---

## Définition

Un **certificat** associe une **clé publique** à un nom de domaine. Il est signé par une **autorité de certification** que le navigateur connaît déjà ; c'est ce qui lui permet de vérifier qu'il parle au vrai site.

## Analogie

Une carte d'identité : la photo te ressemble, et c'est la préfecture qui la garantit.

## En pratique

```bash
# Dates de validité et domaine d'un certificat
openssl s_client -connect www.exemple.fr:443 < /dev/null 2>/dev/null | openssl x509 -noout -subject -dates
```

## Pièges courants

- Oublier de le renouveler : le site affiche une alerte et les clients refusent de se connecter.
- Accepter un certificat invalide « pour tester » et oublier de retirer l'option : n'importe qui peut alors se faire passer pour le serveur.

## À retenir

- Une clé publique liée à un domaine.
- Signé par une autorité que le navigateur connaît.
- Il expire : automatiser son renouvellement.
