---
mot: ENTITY
titre: "Entité XML / HTML"
niveau: 3
voir_aussi: [XXE, DTD, ESCAPE]
docs:
  - titre: "OWASP – XML External Entity Prevention"
    url: https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Une entité XML ne peut jamais lire un fichier."
    reponse: faux
    explication: "Une entité externe peut pointer vers un fichier local."
    phrase: "Une entité externe peut lire un fichier."
  - affirmation: "En HTML, `&lt;` affiche le caractère < sans créer de balise."
    reponse: vrai
    explication: "C'est une entité de caractère."
    phrase: "Les entités neutralisent les caractères spéciaux."
---

## Définition

Une **entité** est un **raccourci nommé** remplacé par un contenu quand le document est lu. En HTML elle affiche des caractères spéciaux sans qu'ils soient interprétés. En XML, une **entité externe** peut charger un fichier ou une URL : c'est la porte de l'attaque XXE.

## Analogie

Une abréviation dans un courrier, qu'un secrétaire remplace par le texte complet, même s'il faut aller le chercher dans une armoire fermée.

## En pratique

```html
<!-- affiché comme du texte, jamais exécuté -->
<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>
```

## Pièges courants

- Laisser le parseur XML résoudre les entités externes.
- Croire que l'encodage HTML protège aussi dans un script ou une URL.

## À retenir

- Une entité externe peut lire un fichier.
- Les entités neutralisent les caractères spéciaux.
- Entité = raccourci remplacé à la lecture.
