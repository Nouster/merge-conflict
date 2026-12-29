---
mot: DIALOG
titre: Élément dialog
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Élément dialog
  url: https://developer.mozilla.org/fr/docs/Web/HTML/Element/dialog
defis:
- affirmation: Un formulaire avec la méthode dialog ferme la boîte.
  reponse: vrai
  explication: showModal rend le reste de la page inactif.
  phrase: showModal rend le reste de la page inactif.
- affirmation: L'attribut open suffit à créer une boîte modale.
  reponse: faux
  explication: Appeler showModal pour bloquer le reste de la page.
  phrase: 'Ouvrir une modale avec l''attribut open : appeler showModal pour bloquer le reste de la page.'
---

## Définition

L'élément dialog est **la boîte de dialogue native du HTML**. Ouvert en mode modal, il bloque le reste de la page et gère le focus.

## Analogie

Un vendeur qui pose une question au comptoir, la file attend la réponse.

## En pratique

```html
<dialog id="boite">
  <form method="dialog"><button>Fermer</button></form> <!-- ferme sans script -->
</dialog>
<button onclick="document.getElementById('boite').showModal()">Ouvrir</button>
```

## Pièges courants

- Ouvrir une modale avec l'attribut open : appeler showModal pour bloquer le reste de la page.
- Ne prévoir aucune sortie visible : ajouter un bouton de fermeture.

## À retenir

- showModal rend le reste de la page inactif.
- La touche Échap ferme une boîte ouverte en mode modal.
