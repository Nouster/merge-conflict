---
mot: GLOBAL
titre: "Variable globale"
niveau: 1
voir_aussi: [STATIC, SCOPE]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Un champ `static` modifiable se comporte comme un état global."
    reponse: vrai
    explication: "N'importe quel code peut le changer."
    phrase: "À éviter si modifiable."
  - affirmation: "Java a un mot-clé `global`."
    reponse: faux
    explication: "Ce mot-clé n'existe pas en Java."
    phrase: "Partager un état modifiable pour éviter de passer un paramètre."
---

## Définition

Une « variable globale » est **accessible de partout**. Java n'en a pas vraiment : un champ `public static` s'en approche.

## Analogie

Un tableau blanc dans le couloir : chacun peut effacer.

## En Java

```java
class Config {
  static int essais = 3; // visible partout : à manier avec soin
}
```

## Pièges courants

- Partager un état modifiable pour éviter de passer un paramètre.
- Oublier que plusieurs fils d'exécution peuvent le modifier.

## À retenir

- À éviter si modifiable.
- Une constante partagée ne pose pas ce problème.
