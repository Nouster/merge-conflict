---
mot: JAVASCRIPT
titre: JavaScript
niveau: 1
voir_aussi: [DOM, CONSOLE, HTML]
docs:
  - titre: MDN – JavaScript
    url: https://developer.mozilla.org/fr/docs/Web/JavaScript
defis:
  - affirmation: "JavaScript est une version allégée de Java."
    reponse: faux
    explication: "Seul le nom se ressemble."
    phrase: "Java et JavaScript sont deux langages sans lien, malgré leur nom."
  - affirmation: "JavaScript peut modifier la page sans la recharger."
    reponse: vrai
    explication: "Il agit sur le DOM."
    phrase: "JavaScript peut modifier la page sans la recharger."
---

## Définition

**JavaScript** est le langage que le navigateur **exécute** dans la page. Il réagit aux clics, modifie le contenu à travers le DOM, et envoie des requêtes au serveur sans recharger la page. Il tourne aussi côté serveur, avec Node.js.

## Analogie

Le machiniste d'un théâtre : il change le décor pendant la pièce, sans baisser le rideau.

## En pratique

```javascript
const bouton = document.querySelector("button");
bouton.addEventListener("click", () => {
  bouton.textContent = "Merci !";
});
```

## Pièges courants

- Confondre JavaScript et Java.
- Faire confiance à une vérification faite seulement en JavaScript : le serveur doit revérifier.

## À retenir

- JavaScript peut modifier la page sans la recharger.
- Java et JavaScript sont deux langages sans lien, malgré leur nom.
