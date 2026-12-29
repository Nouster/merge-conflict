---
mot: SASS
titre: Sass
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Sass
  url: https://sass-lang.com/documentation/
defis:
- affirmation: Les variables Sass sont remplacées au moment de la compilation.
  reponse: vrai
  explication: Le navigateur reçoit du CSS produit à partir des fichiers Sass.
  phrase: Le navigateur reçoit du CSS produit à partir des fichiers Sass.
- affirmation: Le navigateur sait lire directement un fichier scss.
  reponse: faux
  explication: Le compiler d'abord en CSS.
  phrase: 'Livrer un fichier .scss au navigateur : le compiler d''abord en CSS.'
---

## Définition

Sass est **un préprocesseur qui ajoute variables, mixins et modules au CSS**. Il est compilé en CSS ordinaire, ce qui évite les répétitions.

## Analogie

Une recette notée avec des raccourcis, réécrite en entier avant d'être donnée au cuisinier.

## En pratique

```text
$primaire: #336699;          // variable remplacée à la compilation
.bouton {
  color: $primaire;
  &:hover { opacity: 0.8; }
}
```

## Pièges courants

- Livrer un fichier .scss au navigateur : le compiler d'abord en CSS.
- Imbriquer sur de nombreux niveaux : les sélecteurs deviennent lourds, rester à peu de profondeur.

## À retenir

- Le navigateur reçoit du CSS produit à partir des fichiers Sass.
- Une étape de compilation est nécessaire.
