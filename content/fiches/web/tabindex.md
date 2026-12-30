---
mot: TABINDEX
titre: tabindex
niveau: 3
voir_aussi: []
docs:
- titre: Documentation tabindex
  url: https://developer.mozilla.org/fr/docs/Web/HTML/Global_attributes/tabindex
defis:
- affirmation: La valeur 0 place l'élément dans l'ordre naturel du document.
  reponse: vrai
  explication: La valeur -1 permet le focus par script sans arrêt au clavier.
  phrase: La valeur -1 permet le focus par script sans arrêt au clavier.
- affirmation: Des valeurs positives sont la bonne façon d'ordonner le focus d'une page.
  reponse: faux
  explication: Suivre l'ordre du HTML avec la valeur 0.
  phrase: 'Donner des valeurs positives pour ordonner la page : suivre l''ordre du HTML avec la valeur 0.'
---

## Définition

L'attribut tabindex **règle si un élément peut recevoir le focus et à quel rang** au clavier. Il sert surtout aux composants faits sur mesure.

## Analogie

La file d'attente d'un guichet, on peut ajouter une personne à sa place ou la laisser entrer seulement sur appel.

## En pratique

```html
<div role="button" tabindex="0">Ouvrir</div> <!-- atteignable au clavier -->
<div id="alerte" tabindex="-1">Erreur</div>
<button>Envoyer</button>
```

## Pièges courants

- Donner des valeurs positives pour ordonner la page : suivre l'ordre du HTML avec la valeur 0.
- Croire que la valeur 0 rend un div cliquable avec Entrée : il faut gérer la touche ou utiliser un button.

## À retenir

- La valeur -1 permet le focus par script sans arrêt au clavier.
- Un button natif est focalisable sans cet attribut.
