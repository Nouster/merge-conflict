---
mot: VAR
titre: var
niveau: 3
voir_aussi: [GENERIQUE, FINAL, LAMBDA]
docs:
  - titre: JEP 286 – Local-Variable Type Inference
    url: https://openjdk.org/jeps/286
defis:
  - affirmation: "Avec `var`, le type d'une variable peut changer en cours de route."
    reponse: faux
    explication: "Le type est déduit, mais reste statique."
    phrase: "Type déduit, mais toujours statique."
  - affirmation: "`var x = null;` ne compile pas."
    reponse: vrai
    explication: "Impossible de déduire un type."
    phrase: "`var x = null;` ou `var x;` : impossible de déduire un type."
---

## Définition

**`var`** laisse le compilateur **déduire le type** d'une variable locale à partir de sa valeur. Le typage reste **statique** : la variable garde pour toujours le type déduit. Disponible depuis Java 10.

## Analogie

Ranger un objet dans un tiroir déjà étiqueté par sa forme : on n'écrit pas l'étiquette, mais on ne pourra pas y mettre autre chose.

## En Java

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Demo {
    public static void main(String[] args) {
        var stock = new HashMap<String, List<Integer>>();   // type déduit, écrit une seule fois
        stock.put("clavier", new ArrayList<>(List.of(3, 5)));
        for (var e : stock.entrySet()) {
            System.out.println(e.getKey() + " " + e.getValue());
        }
        // stock = "texte";  → ne compile pas : le type reste HashMap
    }
}
```

## Pièges courants

- `var x = null;` ou `var x;` : impossible de déduire un type.
- L'utiliser quand le type n'est pas évident à la lecture : `var r = service.traiter();` cache l'information.

## À retenir

- Type déduit, mais toujours statique.
- Variables locales seulement.
- Quand le type se lit à droite du `=`.
