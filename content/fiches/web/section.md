---
mot: SECTION
titre: Section
niveau: 1
voir_aussi: [MAIN, ASIDE]
docs:
  - titre: MDN – Élément section
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section
defis:
  - affirmation: "Une section regroupe un thème du contenu, en général avec son titre."
    reponse: vrai
    explication: "C'est le sens de la balise : un bloc thématique, souvent introduit par un titre."
    phrase: "Utiliser section comme simple boîte de mise en forme : sans titre propre, un div est plus adapté."
  - affirmation: "Une section peut remplacer n'importe quel div, même sans rapport avec un thème."
    reponse: faux
    explication: "Un div sert de conteneur neutre ; une section porte un sens thématique."
    phrase: "Confondre section et div : la section a un sens thématique, le div n'en a aucun."
---

## Définition

L'élément **section** délimite une partie **thématique** d'une page, en général avec son propre titre. Il sert à structurer le contenu, pas seulement à le mettre en forme.

## Analogie

Un chapitre d'un livre : il a un titre et traite d'un sujet précis, à l'intérieur du livre.

## En pratique

```html
<section>
  <h2>Résultats</h2>
  <p>Trois équipes ont terminé.</p>
</section>
```

## Pièges courants

- Utiliser section comme simple boîte de mise en forme : sans titre propre, un div est plus adapté.
- Confondre section et div : la section a un sens thématique, le div n'en a aucun.

## À retenir

- section = partie thématique, en général titrée.
- Sans thème ni titre, préférer div.
