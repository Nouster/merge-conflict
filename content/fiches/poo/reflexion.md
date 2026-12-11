---
mot: REFLEXION
titre: Réflexion
niveau: 3
voir_aussi: [CLASSE, VISIBILITE, ENCAPSULATION, ASSERT]
docs:
  - titre: Oracle – Réflexion
    url: https://docs.oracle.com/javase/tutorial/reflect/index.html
defis:
  - affirmation: "La réflexion respecte la visibilité des attributs `private`."
    reponse: faux
    explication: "Elle peut les lire et les modifier avec `setAccessible(true)`."
    phrase: "S'en servir quand un appel direct suffirait : plus lent, moins lisible."
  - affirmation: "La réflexion permet de charger une classe à partir de son nom."
    reponse: vrai
    explication: "Avec `Class.forName(\"nom\")`."
    phrase: "Contourne la visibilité et le compilateur."
---

## Définition

La **réflexion** est une API qui permet d'**inspecter et d'utiliser des classes à l'exécution** : noms, méthodes, attributs, constructeurs, même privés. Les frameworks l'emploient pour **instancier et configurer** des objets.

## Analogie

Un inspecteur qui ouvre un boîtier pour voir comment il est fait, sans attendre l'autorisation du fabricant.

## En Java

```java
import java.lang.reflect.Method;

class Demo {
    void exemple() throws Exception {
        Class<?> c = Class.forName("java.lang.String");
        for (Method m : c.getDeclaredMethods()) {
            System.out.println(m.getName());       // liste des méthodes de String
        }
    }
}
```

## Pièges courants

- S'en servir quand un appel direct suffirait : plus lent, moins lisible.
- Renommer une méthode : tout appel par réflexion casse à l'exécution, sans erreur à la compilation.

## À retenir

- Puissante, mais lente et fragile.
- Contourne la visibilité et le compilateur.
