---
mot: RESOLVER
titre: "Résolveur DNS"
niveau: 3
voir_aussi: [DDOS]
docs:
  - titre: "MDN – Glossaire DNS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "Un résolveur DNS interroge la chaîne DNS et met les réponses en cache."
    reponse: vrai
    explication: "Le cache du résolveur suit le TTL de chaque réponse."
    phrase: "Croire que le résolveur héberge le site : il ne fait que chercher l'adresse IP."
  - affirmation: "Un résolveur héberge lui-même le site web du nom demandé."
    reponse: faux
    explication: "Il cherche seulement l'adresse ; le site est servi par un autre serveur."
    phrase: "Oublier le TTL : une réponse en cache reste utilisée jusqu'à expiration, même si l'IP a changé."
---

## Définition

Un **résolveur DNS** interroge à la place du client la chaîne des serveurs DNS pour transformer un nom en adresse IP. Il garde les réponses en cache pendant la durée de leur TTL.

## Analogie

Un standard téléphonique qui cherche le bon numéro à votre place, puis retient les réponses pour les appels suivants.

## En pratique

```bash
dig exemple.fr A +short
dig @1.1.1.1 exemple.fr A
```

## Pièges courants

- Croire que le résolveur héberge le site : il ne fait que chercher l'adresse IP.
- Oublier le TTL : une réponse en cache reste utilisée jusqu'à expiration, même si l'IP a changé.

## À retenir

- Le résolveur interroge la chaîne DNS et met les réponses en cache.
- Le TTL fixe la durée pendant laquelle une réponse reste en cache.
