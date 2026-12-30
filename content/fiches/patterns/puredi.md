---
mot: PUREDI
titre: Pure DI
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Pure DI
  url: https://blog.ploeh.dk/2014/06/10/pure-di/
defis:
- affirmation: On peut pratiquer l'injection de dépendances sans aucun framework.
  reponse: vrai
  explication: Les dépendances sont passées par constructeur.
  phrase: Les dépendances sont passées par constructeur.
- affirmation: L'injection de dépendances impose d'utiliser un conteneur.
  reponse: faux
  explication: Les assembler au point d'entrée de l'application.
  phrase: 'Créer les dépendances au fil des classes : les assembler au point d''entrée de l''application.'
---

## Définition

La Pure DI consiste à **injecter les dépendances à la main, sans conteneur**. L'assemblage est du code ordinaire, vérifié par le compilateur.

## Analogie

Monter soi-même un meuble pièce par pièce au lieu de le commander assemblé.

## En Java

```java
class Demo {
    record Repo() {}
    record Service(Repo repo) {}
    public static void main(String[] args) {
        var service = new Service(new Repo()); // câblage manuel au point d'entrée
        System.out.println(service);
    }
}
```

## Pièges courants

- Créer les dépendances au fil des classes : les assembler au point d'entrée de l'application.
- Croire qu'un conteneur est obligatoire : injecter par constructeur avec de simples new.

## À retenir

- Les dépendances sont passées par constructeur.
- L'assemblage se fait en un seul endroit.
