---
mot: OVERRIDE
titre: "Override"
niveau: 1
voir_aussi: ["STATIC", "GETTER"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Cette annotation fait échouer la compilation si aucune méthode parente ne correspond."
    reponse: vrai
    explication: "Le compilateur contrôle la signature de la méthode héritée."
    phrase: "Toujours annoter les redéfinitions"
  - affirmation: "@Override est nécessaire pour que la méthode soit appelée."
    reponse: faux
    explication: "Une méthode redéfinie est appelée sans cette annotation : elle ne sert qu'à la vérification."
    phrase: "@Override crée la méthode"
---

## Définition

Annotation qui indique qu'une méthode **redéfinit** une méthode héritée. Le compilateur vérifie la signature.

## Analogie

Comme signaler à un correcteur qu'on reprend une règle existante pour la modifier.

## En Java

```java
@Override // le compilateur vérifie le parent
public String toString() {
    return "Produit";
}
```

## Pièges courants

- @Override crée la méthode
- Une faute de frappe sans @Override passe inaperçue

## À retenir

- Toujours annoter les redéfinitions
- Une erreur de compilation signale une signature fausse
