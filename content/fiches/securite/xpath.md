---
mot: XPATH
titre: Injection XPath
niveau: 2
voir_aussi: [SQLI, ECHAPPER, XXE]
docs:
  - titre: OWASP – XPath Injection
    url: https://owasp.org/www-community/attacks/XPATH_Injection
defis:
  - affirmation: "XPath ne sert qu'à afficher des pages web."
    reponse: faux
    explication: "Il interroge des documents XML."
    phrase: "XPath interroge des documents XML et s'injecte comme SQL."
  - affirmation: "Une injection XPath peut contourner une connexion."
    reponse: vrai
    explication: "Comme une injection SQL."
    phrase: "Une injection XPath peut contourner une connexion."
---

## Définition

**XPath** est un langage de **requête sur des documents XML** : `//utilisateur[login='lea']`. Si la saisie est collée dans l'expression, `' or '1'='1` rend la condition toujours vraie. On utilise des variables liées quand la bibliothèque le permet, sinon on échappe les apostrophes.

## Analogie

Chercher une fiche dans un classeur avec une consigne qu'on peut réécrire en cours de route.

## En Java

```java
import javax.xml.xpath.XPath;
import javax.xml.xpath.XPathFactory;

class Exemple {
    static String requete(String login) {
        XPath xpath = XPathFactory.newInstance().newXPath();
        xpath.setXPathVariableResolver(nom -> login);         // valeur liée, jamais collée
        return "//utilisateur[login=$login]";
    }
}
```

## Pièges courants

- Construire l'expression XPath par concaténation de la saisie.
- Croire qu'un fichier XML de configuration est à l'abri des injections.

## À retenir

- XPath interroge des documents XML et s'injecte comme SQL.
- Une injection XPath peut contourner une connexion.
