---
mot: LAZY
titre: Chargement paresseux (lazy)
niveau: 3
voir_aussi: [PROXY, REPOSITORY, SINGLETON]
docs:
  - titre: Martin Fowler – Lazy Load
    url: https://martinfowler.com/eaaCatalog/lazyLoad.html
defis:
  - affirmation: "Une collection paresseuse JPA se lit sans problème après la fermeture de la session."
    reponse: faux
    explication: "`LazyInitializationException`."
    phrase: "JPA : parcourir une collection paresseuse après la fermeture de la session lève une `LazyInitializationException`."
  - affirmation: "Un chargement paresseux déclenché dans une boucle peut causer des requêtes N+1."
    reponse: vrai
    explication: "Une requête par élément."
    phrase: "Une boucle qui déclenche un chargement par élément : le problème des requêtes N+1."
---

## Définition

Le **chargement paresseux** (*lazy loading*) **retarde** le calcul ou la lecture d'une donnée **jusqu'au premier accès**. On ne paie que ce que l'on utilise ; en JPA, `FetchType.LAZY` ne charge une collection que lorsqu'on la parcourt.

## Analogie

Un restaurant qui cuisine à la commande : rien n'est préparé tant que personne ne l'a demandé.

## En Java

```java
import java.util.Map;

class Configuration {
    private Map<String, String> valeurs;          // pas encore chargé

    String get(String cle) {
        if (valeurs == null) valeurs = charger();  // chargé au premier accès seulement
        return valeurs.get(cle);
    }

    private Map<String, String> charger() {
        System.out.println("lecture du fichier…");
        return Map.of("port", "8080");
    }
}

class Demo {
    public static void main(String[] args) {
        Configuration conf = new Configuration();
        System.out.println(conf.get("port"));      // lecture du fichier…, puis 8080
        System.out.println(conf.get("port"));      // 8080, sans relire
    }
}
```

## Pièges courants

- JPA : parcourir une collection paresseuse après la fermeture de la session lève une `LazyInitializationException`.
- Une boucle qui déclenche un chargement par élément : le problème des requêtes N+1.

## À retenir

- Charger au premier accès, pas avant.
- `FetchType.LAZY` en JPA.
- Attention aux requêtes N+1.
