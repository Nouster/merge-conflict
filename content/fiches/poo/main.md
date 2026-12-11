---
mot: MAIN
titre: Méthode main
niveau: 1
voir_aussi: [METHODE, STATIQUE, CLASSE]
docs:
  - titre: Tutoriel Java (Oracle) – Hello World
    url: https://docs.oracle.com/javase/tutorial/getStarted/application/index.html
defis:
  - affirmation: "Sans `static`, la JVM ne trouve pas la méthode `main`."
    reponse: vrai
    explication: "Aucun objet n'existe encore au démarrage."
    phrase: "Oublier `static` : la JVM ne la trouve pas."
  - affirmation: "Il est conseillé de mettre toute l'application dans `main`."
    reponse: faux
    explication: "`main` doit juste lancer le reste."
    phrase: "Mettre toute l'application dans `main` : elle doit juste lancer le reste."
---

## Définition

La méthode **`main`** est le **point de départ** d'un programme Java : c'est elle que la JVM appelle quand on lance la classe.

## Analogie

La porte d'entrée d'une maison : on peut avoir dix pièces, on entre toujours par là.

## En Java

```java
class Boutique {
    public static void main(String[] args) { // la JVM commence ici
        System.out.println("Bienvenue !");
    }
}
```

## Pièges courants

- Oublier `static` : la JVM ne la trouve pas.
- Mettre toute l'application dans `main` : elle doit juste lancer le reste.

## À retenir

- Le point d'entrée du programme.
- `public static void main(String[] args)`.
