---
mot: HASHCODE
titre: hashCode
niveau: 2
voir_aussi: [EQUALS, TOSTRING, OBJECT]
docs:
  - titre: Javadoc – Object.hashCode
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode()
defis:
  - affirmation: "Deux objets qui ont le même hashCode sont forcément égaux."
    reponse: faux
    explication: "Les collisions existent."
    phrase: "Croire que deux hashCode égaux veulent dire deux objets égaux : les collisions existent."
  - affirmation: "Deux objets égaux selon `equals` doivent avoir le même hashCode."
    reponse: vrai
    explication: "C'est le contrat des collections « hash »."
    phrase: "Égaux selon `equals` ⇒ même hashCode."
---

## Définition

**`hashCode`** calcule un **nombre** à partir d'un objet. Les `HashMap` et `HashSet` s'en servent pour ranger et retrouver les objets vite. Règle : deux objets **égaux** selon `equals` doivent avoir le **même** hashCode.

## Analogie

Le numéro de casier à la consigne : il dit où chercher ; deux objets identiques doivent aller dans le même casier.

## En Java

```java
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

record Produit(String code) {}   // un record génère equals et hashCode cohérents

class Demo {
    public static void main(String[] args) {
        Set<Produit> vus = new HashSet<>();
        vus.add(new Produit("A1"));
        System.out.println(vus.contains(new Produit("A1")));   // true
        System.out.println(Objects.hash("A1") == Objects.hash("A1")); // true
    }
}
```

## Pièges courants

- Le calculer à partir d'un champ modifiable : l'objet change de casier et devient introuvable dans le `HashSet`.
- Croire que deux hashCode égaux veulent dire deux objets égaux : les collisions existent.

## À retenir

- Range les objets dans les collections « hash ».
- Égaux selon `equals` ⇒ même hashCode.
- Un `record` les génère tout seul.
