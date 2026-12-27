---
mot: FORM
titre: FORM
niveau: 1
voir_aussi: [ALERT, PROMPT]
docs:
  - titre: "MDN – Élément form"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form
defis:
  - affirmation: "Un champ sans attribut name n'est jamais transmis au serveur."
    reponse: vrai
    explication: "Le navigateur n'envoie que les champs nommés."
    phrase: "Sans name, un champ n'est jamais transmis."
  - affirmation: "Un form peut contenir un autre form pour mieux grouper les champs."
    reponse: faux
    explication: "Les formulaires imbriqués sont invalides en HTML."
    phrase: "Imbriquer un form dans un autre : c'est invalide en HTML."
---

## Définition

La balise **form** regroupe des champs de saisie et les envoie au serveur quand on valide. Chaque champ doit porter un attribut name pour être transmis.

## Analogie

Une enveloppe : tout ce qu'on glisse dedans part ensemble à l'adresse indiquée.

## En pratique

```html
<form action="/inscription" method="post">
  <input name="pseudo">
  <button>Envoyer</button>
</form>
```

## Pièges courants

- Oublier l'attribut name : le champ n'est alors pas envoyé au serveur.
- Imbriquer un form dans un autre : c'est invalide en HTML.

## À retenir

- form envoie ses champs à l'adresse de action, avec la méthode method.
- Sans name, un champ n'est jamais transmis.
