---
mot: FILE
titre: "File (java.io)"
niveau: 2
voir_aussi: ["HASH", "COOKIE"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Créer un objet File ne crée pas le fichier sur le disque."
    reponse: vrai
    explication: "Il ne décrit que le chemin, sans effet sur le disque."
    phrase: "File décrit un chemin, pas le contenu."
  - affirmation: "Un objet File contient le texte du fichier."
    reponse: faux
    explication: "Il ne contient que le chemin, le contenu se lit à part."
    phrase: "Créer un File ne crée pas le fichier sur le disque."
---

## Définition

Objet qui représente un **chemin** vers un **fichier** ou un dossier sur le disque, sans en lire le contenu.

## Analogie

Comme une étiquette qui indique où se trouve un classeur, sans ouvrir le classeur.

## En Java

```java
File fichier = new File("config.yml"); // chemin vers un fichier local
```

## Pièges courants

- Créer un File ne crée pas le fichier sur le disque.
- Le chemin relatif dépend du répertoire de lancement.

## À retenir

- File décrit un chemin, pas le contenu.
- Path est la version plus moderne.
