---
mot: ECLIPSE
titre: "Eclipse"
niveau: 1
voir_aussi: ["INSTALL", "PROJECT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Spring Tools est une distribution adaptée à Spring, dérivée d'un IDE Java."
    reponse: vrai
    explication: "Elle repose sur un IDE Java libre."
    phrase: "Un IDE aide à écrire du code"
  - affirmation: "Eclipse est un serveur web qui héberge les applications Spring."
    reponse: faux
    explication: "Eclipse est un IDE, pas un serveur."
    phrase: "Confondre l'IDE et le serveur : Eclipse aide à écrire le code, Tomcat le sert."
---

## Définition

IDE Java libre et répandu, sur lequel s'appuie une version de Spring Tools.

## Analogie

Comme un atelier équipé d'outils pour écrire et tester le code.

## En pratique

```text
File > Import > Existing Maven Projects # importe un projet Maven
```

## Pièges courants

- Confondre l'IDE et le serveur : Eclipse aide à écrire le code, Tomcat le sert.
- Garder ses réglages dans Eclipse seul : le build doit marcher avec Maven, sans l'IDE.

## À retenir

- Un IDE aide à écrire du code
- Eclipse en est un
