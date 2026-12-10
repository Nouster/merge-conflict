---
mot: GUILLEMETS
titre: Guillemets en JSON
niveau: 1
voir_aussi: [JSON, ANTISLASH, SYNTAXE]
docs:
  - titre: MDN – JSON.parse()
    url: https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
defis:
  - affirmation: "JSON accepte les guillemets simples."
    reponse: faux
    explication: "Seulement les doubles."
    phrase: "JSON n'accepte que les guillemets doubles."
  - affirmation: "Les clés d'un objet JSON sont toujours entre guillemets."
    reponse: vrai
    explication: "Contrairement à JavaScript."
    phrase: "Les clés d'un objet JSON sont toujours entre guillemets."
---

## Définition

En JSON, les textes et **toutes les clés** s'écrivent entre **guillemets doubles** `"…"`. Les guillemets simples sont refusés. Un guillemet à l'intérieur d'un texte se protège avec un antislash : `\"`.

## Analogie

Les guillemets d'une citation dans un journal : ils disent où le texte commence et finit.

## En pratique

```json
{ "titre": "Le \"vrai\" Dune", "pages": 412 }
```

## Pièges courants

- Écrire `{'titre': 'Dune'}` : valide en Python ou JavaScript, refusé en JSON.
- Oublier les guillemets autour d'une clé, comme en JavaScript.

## À retenir

- JSON n'accepte que les guillemets doubles.
- Les clés d'un objet JSON sont toujours entre guillemets.
