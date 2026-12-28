---
mot: INSTALL
titre: "Installation"
niveau: 1
voir_aussi: ["PROJECT", "ECLIPSE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Installer un JDK est nécessaire pour compiler un projet Java."
    reponse: vrai
    explication: "Le compilateur fait partie du JDK."
    phrase: "Installer rend l'outil disponible"
  - affirmation: "Un projet Java se compile sans aucun JDK sur la machine."
    reponse: faux
    explication: "Il faut un JDK pour compiler."
    phrase: "Croire qu'installer lance l'outil : il faut encore l'appeler."
---

## Définition

Mise en place d'un **outil** sur une machine, pour pouvoir l'utiliser en ligne de commande.

## Analogie

Comme brancher un appareil neuf et le rendre utilisable.

## En pratique

```bash
sudo apt install maven # installe Maven sur la machine
```

## Pièges courants

- Croire qu'installer lance l'outil : il faut encore l'appeler.
- Oublier le `PATH` : la commande reste introuvable.

## À retenir

- Installer rend l'outil disponible
- Vérifier avec la version
