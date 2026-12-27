---
mot: HOVER
titre: Survoler un lien
niveau: 1
voir_aussi: [SENDER, SMISHING]
docs:
  - titre: Cybermalveillance.gouv.fr – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Le texte d'un lien dit toujours où il mène."
    reponse: faux
    explication: "Le texte et la destination sont séparés."
    phrase: "Le texte d'un lien et sa destination sont séparés."
  - affirmation: "Il faut lire le domaine juste avant le premier `/`."
    reponse: vrai
    explication: "`banque.fr.arnaque.com` mène chez arnaque.com."
    phrase: "Le vrai domaine se lit juste avant le premier `/`."
---

## Définition

**Survoler** un lien avec la souris (ou faire un appui long sur téléphone) affiche sa **vraie destination** sans l'ouvrir. Le texte visible peut dire n'importe quoi. On lit le **domaine**, juste avant le premier `/` qui suit `https://` : `banque.fr.arnaque.com` appartient à `arnaque.com`.

## Analogie

Lire l'adresse sur l'enveloppe plutôt que le nom écrit en gros sur le prospectus.

## En pratique

```html
<!-- Le texte dit une chose, le href en dit une autre -->
<a href="https://banque.fr.arnaque.com/connexion">https://www.banque.fr</a>
```

## Pièges courants

- Se fier au texte bleu du lien.
- Lire le début de l'adresse (`banque.fr…`) au lieu du vrai domaine.

## À retenir

- Le texte d'un lien et sa destination sont séparés.
- Le vrai domaine se lit juste avant le premier `/`.
