---
mot: DTD
titre: "DTD (définition de type de document)"
niveau: 3
voir_aussi: [XXE, ENTITY, SCHEMA]
docs:
  - titre: "OWASP – XML External Entity Prevention"
    url: https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Désactiver les DTD est sans effet sur XXE."
    reponse: faux
    explication: "C'est la protection la plus sûre."
    phrase: "Interdire les DTD bloque XXE."
  - affirmation: "Une DTD peut déclarer des entités."
    reponse: vrai
    explication: "Certaines pointent vers des fichiers externes."
    phrase: "La DTD déclare les entités."
---

## Définition

Une **DTD** (*Document Type Definition*) décrit la **structure d'un document XML** et peut **déclarer des entités**. Fournie par un attaquant, elle permet de lire des fichiers ou de saturer la mémoire.

## Analogie

Un glossaire joint à une lettre : s'il peut ordonner d'aller ouvrir vos tiroirs, mieux vaut le refuser.

## En Java

```java
import javax.xml.parsers.DocumentBuilderFactory;

class Exemple {
    static DocumentBuilderFactory sur() throws Exception {
        DocumentBuilderFactory f = DocumentBuilderFactory.newInstance();
        f.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true); // pas de DTD
        return f;
    }
}
```

## Pièges courants

- Garder les réglages par défaut du parseur.
- N'interdire que les entités externes et oublier l'expansion en cascade.

## À retenir

- Interdire les DTD bloque XXE.
- La DTD déclare les entités.
- La DTD déclare structure et entités.
