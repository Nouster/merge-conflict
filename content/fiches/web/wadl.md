---
mot: "WADL"
titre: "Format WADL"
niveau: 2
voir_aussi: [EXAMPLE, PATTERN]
docs:
  - titre: Documentation officielle
    url: https://www.w3.org/Submission/wadl/
defis:
  - reponse: vrai
    affirmation: "OpenAPI a largement remplacé WADL pour décrire les API REST."
    explication: "WADL est un format XML qui décrit des services REST."
    phrase: "OpenAPI a largement remplacé WADL pour décrire les API REST."
  - reponse: faux
    affirmation: "WADL est un format JSON utilisé pour décrire les requêtes SOAP."
    explication: "WADL est un format XML, et il décrit des API REST, pas SOAP."
    phrase: "Ne pas confondre WADL et WSDL : le premier décrit des API REST, le second des services SOAP."
---

## Définition

**WADL** (Web Application Description Language) est un format XML qui décrit les ressources, les méthodes et les représentations d'un service REST. Proposé par Sun Microsystems, il a été largement remplacé par OpenAPI.

## Analogie

C'est une notice technique en XML pour une API, un peu comme OpenAPI, mais plus ancienne.

## En pratique

```text
<application xmlns="http://wadl.dev.java.net/2009/02">
  <resources base="https://api.example.com/">
    <resource path="articles"/>
  </resources>
</application>
```

## Pièges courants

- Ne pas confondre WADL et WSDL : le premier décrit des API REST, le second des services SOAP.
- Un fichier WADL reste lisible en XML, mais ses outils se font rares face à OpenAPI.

## À retenir

- WADL décrit les ressources et les méthodes d'un service REST en XML.
- OpenAPI a largement remplacé WADL pour décrire les API REST.
