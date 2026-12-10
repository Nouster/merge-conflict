---
mot: XML
titre: XML
niveau: 2
voir_aussi: [JSON, CONTENTTYPE, SERIALISER]
docs:
  - titre: MDN – Introduction à XML
    url: https://developer.mozilla.org/fr/docs/Web/XML/Guides/XML_introduction
defis:
  - affirmation: "XML a disparu des API."
    reponse: faux
    explication: "Il reste courant dans les services SOAP et les échanges bancaires."
    phrase: "XML reste courant dans SOAP, la banque et les configurations Java."
  - affirmation: "Un document XML a une seule balise racine."
    reponse: vrai
    explication: "Tout le reste est dedans."
    phrase: "Un document XML a une seule balise racine."
---

## Définition

**XML** est un format texte à **balises**, comme HTML, mais où l'on invente ses propres balises. Plus verbeux que JSON, il reste répandu dans les services **SOAP**, la facturation électronique, la banque ou les fichiers de configuration Java comme `pom.xml`.

## Analogie

Une lettre officielle : plus longue qu'un SMS, mais tout y est rangé à sa place.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: application/xml

<livre id="42"><titre>Dune</titre></livre>
```

## Pièges courants

- Oublier de fermer une balise : un document XML mal formé est refusé.
- Croire qu'XML est obsolète et refuser de le lire dans un projet existant.

## À retenir

- Un document XML a une seule balise racine.
- XML reste courant dans SOAP, la banque et les configurations Java.
