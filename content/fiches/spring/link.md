---
mot: LINK
titre: "Lien"
niveau: 1
voir_aussi: ["OBJECT", "COUPLING"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Une clé étrangère crée un lien entre deux tables."
    reponse: vrai
    explication: "Elle référence la clé primaire d'une autre table."
    phrase: "Un lien relie deux entités"
  - affirmation: "Un lien entre deux tables duplique toujours les lignes."
    reponse: faux
    explication: "La clé étrangère référence la ligne sans la copier."
    phrase: "Un lien copie l'objet lié"
---

## Définition

Relation qui **relie** deux entités, par exemple une référence d'objet ou une clé étrangère.

## Analogie

Comme un lien vers une adresse : on accède à l'autre page par ce chemin.

## En Java

```java
private Adresse adresse; // lien vers une autre entité
```

## Pièges courants

- Un lien copie l'objet lié
- Un lien n'existe qu'en base

## À retenir

- Un lien relie deux entités
- Il peut être une référence
