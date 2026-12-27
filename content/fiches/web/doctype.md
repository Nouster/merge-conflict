---
mot: DOCTYPE
titre: Doctype
niveau: 1
voir_aussi: [SCRIPT, ALT]
docs:
  - titre: MDN – Doctype
    url: https://developer.mozilla.org/en-US/docs/Glossary/Doctype
defis:
  - affirmation: "La déclaration en tête d'un fichier HTML indique au navigateur quelle version du langage utiliser."
    reponse: vrai
    explication: "Elle choisit le mode de rendu : le mode standard est activé par <!DOCTYPE html>."
    phrase: "Oublier la déclaration en tête : le navigateur passe en mode de compatibilité, aux comportements anciens."
  - affirmation: "La déclaration doctype est une balise qui doit fermer un élément body."
    reponse: faux
    explication: "Elle n'est pas un élément : elle se place seule, tout en haut du document."
    phrase: "Penser que le doctype se ferme comme une balise : c'est une instruction, placée seule en tête."
---

## Définition

La déclaration **DOCTYPE** est la première ligne d'un document HTML : elle indique au navigateur d'utiliser le **mode standard**, sans le mode de compatibilité des vieux sites. Elle n'est pas un élément et ne se ferme pas.

## Analogie

Le titre d'un document officiel qui précise son modèle : sans lui, on ne sait pas quelles règles de mise en forme appliquer.

## En pratique

```html
<!DOCTYPE html>
<html lang="fr">
  <head><title>Accueil</title></head>
</html>
```

## Pièges courants

- Oublier la déclaration en tête : le navigateur passe en mode de compatibilité, aux comportements anciens.
- Penser que le doctype se ferme comme une balise : c'est une instruction, placée seule en tête.

## À retenir

- <!DOCTYPE html> se place tout en haut, avant <html>.
- Elle active le mode standard du navigateur.
