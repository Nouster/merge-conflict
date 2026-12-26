---
mot: SOAP
titre: "SOAP"
niveau: 2
voir_aussi: [WSDL, CONTRACT]
docs:
  - titre: "MDN – Glossaire : SOAP"
    url: https://developer.mozilla.org/en-US/docs/Glossary/SOAP
defis:
  - affirmation: "Sans WSDL, un client SOAP ne sait pas quelles opérations sont disponibles."
    reponse: vrai
    explication: "Le WSDL décrit les opérations et messages du service."
    phrase: "Ignorer le WSDL : sans lui, le client ne sait pas quelles opérations appeler."
  - affirmation: "SOAP repose sur du JSON sans structure imposée."
    reponse: faux
    explication: "SOAP échange des messages XML dans une enveloppe structurée."
    phrase: "Croire que SOAP est simplement du JSON : il repose sur des enveloppes XML strictes."
---

## Définition

**SOAP** est un protocole d'échange de messages XML, dans une enveloppe au cadre strict, dont le contrat est décrit par un WSDL. Il s'oppose à REST, plus léger et fondé sur les ressources et les méthodes HTTP.

## Analogie

Une lettre recommandée dans une enveloppe normalisée : rigide, mais chacun sait la lire.

## En pratique

```http
POST /ws HTTP/1.1
Host: services.exemple.fr
Content-Type: text/xml; charset=utf-8
SOAPAction: "GetSolde"
```

## Pièges courants

- Croire que SOAP est simplement du JSON : il repose sur des enveloppes XML strictes.
- Ignorer le WSDL : sans lui, le client ne sait pas quelles opérations appeler.

## À retenir

- SOAP échange des messages XML dans une enveloppe.
- Il est plus rigide que REST.
