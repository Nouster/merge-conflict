---
mot: INNERHTML
titre: innerHTML
niveau: 3
voir_aussi: [EVAL, NONCE, SRI]
docs:
  - titre: MDN – Element.innerHTML (sécurité)
    url: https://developer.mozilla.org/fr/docs/Web/API/Element/innerHTML
defis:
  - affirmation: "innerHTML n'exécute pas les balises script : il est donc sans danger."
    reponse: faux
    explication: "`<img onerror=…>` s'exécute quand même."
    phrase: "Croire qu'il est sûr parce qu'il n'exécute pas `<script>` : `<img onerror=…>` s'exécute quand même."
  - affirmation: "textContent affiche le texte tel quel, sans l'interpréter."
    reponse: vrai
    explication: "Les balises s'affichent comme du texte."
    phrase: "textContent pour afficher du texte."
---

## Définition

**innerHTML** remplace le contenu d'un élément en **interprétant** la chaîne comme du HTML. Avec une donnée de l'utilisateur, c'est la porte d'entrée classique du XSS côté navigateur ; **textContent**, lui, affiche le texte tel quel.

## Analogie

Coller une affiche reçue par la poste sans la regarder, au lieu de recopier soi-même son texte.

## En pratique

```javascript
const commentaire = '<img src="x" onerror="alert(document.cookie)">';
const el = document.querySelector("#avis");
// el.innerHTML = commentaire;  → l'attribut onerror s'exécuterait
el.textContent = commentaire; // affiché comme du texte, rien ne s'exécute
```

## Pièges courants

- Croire qu'il est sûr parce qu'il n'exécute pas `<script>` : `<img onerror=…>` s'exécute quand même.
- Assembler du HTML avec des gabarits `${…}` puis le passer à innerHTML : chaque variable doit être échappée.

## À retenir

- Interprète du HTML : dangereux avec une donnée de l'utilisateur.
- textContent pour afficher du texte.
- Sinon, nettoyer avec une bibliothèque éprouvée.
