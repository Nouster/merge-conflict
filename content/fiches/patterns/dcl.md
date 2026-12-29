---
mot: DCL
titre: DCL
niveau: 3
voir_aussi: []
docs:
- titre: docs.oracle.com
  url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html
defis:
- affirmation: Deux tests, un verrou.
  reponse: vrai
  explication: Le double-checked locking teste l'instance avant et après le verrou pour ne synchroniser qu'à la création..
  phrase: Deux tests, un verrou.
- affirmation: 'Bonne idée : oublier volatile.'
  reponse: faux
  explication: Un thread peut voir un objet incomplet.
  phrase: 'Oublier volatile : un thread peut voir un objet incomplet.'
---

## Définition

Le **double-checked locking** teste l'instance avant et après le verrou pour ne synchroniser qu'à la création.

## Analogie

Vérifier la porte, puis revérifier une fois la clé en main.

## En Java

```java
class Db {
    private static volatile Db instance; // volatile obligatoire

    static Db get() {
        if (instance == null) {
            synchronized (Db.class) {
                if (instance == null) instance = new Db();
            }
        }
        return instance;
    }
}
```

## Pièges courants

- Oublier volatile : un thread peut voir un objet incomplet.
- L'écrire quand un enum ou une classe interne suffit : plus simple et sûr.

## À retenir

- Deux tests, un verrou.
- `volatile` est requis.
