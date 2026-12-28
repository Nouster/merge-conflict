---
mot: TEMPLATE
titre: "Template"
niveau: 1
voir_aussi: ["LIBRARY", "PATH"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un template reçoit des valeurs à l'exécution pour produire une page."
    reponse: vrai
    explication: "Les emplacements sont remplis avec les données."
    phrase: "Le template reçoit des valeurs"
  - affirmation: "Un template contient toutes les données de la base."
    reponse: faux
    explication: "Il ne contient que la structure et les emplacements."
    phrase: "Le confondre avec une page finie : ses emplacements sont remplis à l'exécution."
---

## Définition

Modèle de page ou de fichier avec des **emplacements** remplis à l'exécution.

## Analogie

Comme une lettre type où l'on remplace seulement le nom du destinataire.

## En pratique

```text
<p th:text="${nom}">Nom</p> # emplacement rempli
```

## Pièges courants

- Le confondre avec une page finie : ses emplacements sont remplis à l'exécution.
- Y mettre des calculs : il ne doit qu'afficher.

## À retenir

- Le template reçoit des valeurs
- Il évite de dupliquer les pages
