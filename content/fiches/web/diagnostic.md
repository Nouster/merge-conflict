---
mot: DIAGNOSTIC
titre: Diagnostic réseau
niveau: 3
voir_aussi: [CURL, DEVTOOLS, STATUT]
docs:
  - titre: MDN – Aperçu du réseau dans les DevTools
    url: https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/
defis:
  - affirmation: "Pour diagnostiquer, on change le code jusqu'à ce que ça marche."
    reponse: faux
    explication: "On observe d'abord les faits."
    phrase: "On observe d'abord les faits avant de corriger."
  - affirmation: "On remonte les couches : DNS, connexion, TLS, puis HTTP."
    reponse: vrai
    explication: "Du plus bas au plus haut."
    phrase: "On remonte les couches : DNS, connexion, TLS, puis HTTP."
---

## Définition

Le **diagnostic** cherche **ce qui cloche** entre client et serveur à partir de **faits observés**, pas d'intuitions. On remonte les couches : le nom se résout-il (DNS) ? le port répond-il ? TLS passe-t-il ? quel code HTTP revient ?

## Analogie

Un médecin qui prend la température et la tension avant de prescrire.

## En pratique

```bash
dig +short api.exemple.fr
nc -vz api.exemple.fr 443
curl -v https://api.exemple.fr/sante
```

## Pièges courants

- Changer plusieurs choses à la fois sans savoir laquelle a réglé le problème.
- Accuser le serveur sans avoir regardé le code HTTP renvoyé.

## À retenir

- On observe d'abord les faits avant de corriger.
- On remonte les couches : DNS, connexion, TLS, puis HTTP.
