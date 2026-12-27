---
mot: "SOAP"
titre: "SOAP"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un WSDL décrit les opérations d'un service SOAP."
    reponse: vrai
    explication: "Contrat."
    phrase: "XML."
  - affirmation: "SOAP impose JSON."
    reponse: faux
    explication: "XML."
    phrase: "Le confondre avec REST."
---

## Définition

**SOAP** est un **protocole de messages XML** pour services web.

## Analogie

Un courrier recommandé très formel.

## En Java

```java
class Soap { String body = "<soap:Envelope/>"; }
```

## Pièges courants

- Le confondre avec REST.
- Ignorer le WSDL.

## À retenir

- XML.
- Contrat WSDL.
