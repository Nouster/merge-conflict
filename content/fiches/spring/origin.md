---
mot: ORIGIN
titre: "Origine"
niveau: 1
voir_aussi: ["URL", "SERVER"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "L'origine d'une requête est composée du schéma, de l'hôte et du port."
    reponse: vrai
    explication: "Ces trois éléments identifient la provenance."
    phrase: "Origine = schéma, hôte, port"
  - affirmation: "L'origine d'une requête comprend obligatoirement le chemin complet."
    reponse: faux
    explication: "Elle se limite au schéma, à l'hôte et au port."
    phrase: "Y inclure le chemin : l'origine se limite au protocole, à l'hôte et au port."
---

## Définition

Triplet **schéma, hôte et port** d'où provient une requête. CORS s'appuie dessus.

## Analogie

Comme l'adresse de l'expéditeur sur une lettre.

## En pratique

```properties
spring.web.cors.allowed-origins=https://exemple.com # origine autorisée
```

## Pièges courants

- Y inclure le chemin : l'origine se limite au protocole, à l'hôte et au port.
- Oublier le port : `localhost:3000` et `localhost:8080` sont deux origines.

## À retenir

- Origine = schéma, hôte, port
- CORS la vérifie
