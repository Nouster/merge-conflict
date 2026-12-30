---
mot: SMARTHTTP
titre: Smart HTTP
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Smart HTTP
  url: https://git-scm.com/book/en/v2/Git-on-the-Server-Smart-HTTP
defis:
- affirmation: Avec Smart HTTP, le serveur n'envoie que les objets qui manquent au client.
  reponse: vrai
  explication: Le serveur calcule le pack à envoyer.
  phrase: Le serveur calcule le pack à envoyer
- affirmation: Un clone par HTTP oblige à retélécharger tout le dépôt à chaque fetch.
  reponse: faux
  explication: La négociation n'envoie que les objets manquants.
  phrase: 'Croire que HTTP impose de tout retélécharger : la négociation n''envoie que les objets manquants.'
---

## Définition

Smart HTTP est le **protocole où Git dialogue avec un programme côté serveur** par HTTP. Seuls les objets manquants sont calculés puis envoyés.

## Analogie

Un magasinier qui prépare exactement ta commande, au lieu de te laisser fouiller les rayons.

## En pratique

```text
# Git demande d'abord les références
GET /depot.git/info/refs?service=git-upload-pack HTTP/1.1
Host: exemple.org
Git-Protocol: version=2
```

## Pièges courants

- Croire que HTTP impose de tout retélécharger : la négociation n'envoie que les objets manquants.
- Servir le dossier comme de simples fichiers : on retombe sur l'ancien mode dumb, lent et limité.

## À retenir

- Le serveur calcule le pack à envoyer
- git http-backend le met en œuvre
