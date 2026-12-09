---
mot: SET
titre: Set
niveau: 2
voir_aussi: [COLLECTION, LISTE, HASHCODE, EQUALS]
docs:
  - titre: The Java Tutorials – L'interface Set
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/set.html
defis:
  - affirmation: "Un `Set` conserve toujours l'ordre d'insertion."
    reponse: faux
    explication: "Ça dépend de l'implémentation : `HashSet` n'a pas d'ordre garanti, `LinkedHashSet` garde l'insertion."
    phrase: "Mettre dans un `Set` des objets sans `equals` ni `hashCode` cohérents : les doublons passent."
  - affirmation: "Ajouter deux fois le même élément à un `Set` ne l'ajoute qu'une fois."
    reponse: vrai
    explication: "L'égalité est décidée par `equals` et `hashCode`."
    phrase: "Idéal pour tester l'appartenance."
---

## Définition

Un **`Set`** est une collection **sans doublons**. Ajouter un élément déjà présent n'a aucun effet. Il sert à tester l'**appartenance** et à **dédoublonner** rapidement.

## Analogie

Une liste d'invités : chaque personne n'y figure qu'une fois.

## En Java

```java
import java.util.HashSet;
import java.util.Set;

class Demo {
    void exemple() {
        Set<String> mails = new HashSet<>();
        mails.add("ada@exemple.fr");
        boolean nouveau = mails.add("ada@exemple.fr");   // false : déjà présent
        System.out.println(nouveau + " " + mails.size());   // false 1
    }
}
```

## Pièges courants

- Mettre dans un `Set` des objets sans `equals` ni `hashCode` cohérents : les doublons passent.
- Compter sur un ordre précis avec un `HashSet`.

## À retenir

- Pas de doublons, ordre selon l'implémentation.
- Idéal pour tester l'appartenance.
