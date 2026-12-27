---
mot: INTEGRITY
titre: "Intégrité"
niveau: 3
voir_aussi: [TAMPERING, CHECKSUM, HMAC, SRI]
docs:
  - titre: "NIST – Integrity"
    url: https://csrc.nist.gov/glossary/term/integrity
defis:
  - affirmation: "Chiffrer un message garantit toujours son intégrité."
    reponse: faux
    explication: "Certains modes permettent de le modifier sans détection."
    phrase: "L'intégrité demande un contrôle dédié."
  - affirmation: "L'intégrité fait partie des trois piliers avec la confidentialité et la disponibilité."
    reponse: vrai
    explication: "C'est le I de la triade."
    phrase: "La triade : confidentialité, intégrité, disponibilité."
---

## Définition

L'**intégrité** garantit qu'une donnée **n'a pas été modifiée sans autorisation**. On la protège avec des droits, des empreintes, des MAC ou des signatures.

## Analogie

Le sceau sur un bocal : intact, personne n'y a touché.

## En pratique

```html
<script src="https://cdn.exemple.fr/lib.js"
        integrity="sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC"
        crossorigin="anonymous"></script>
```

## Pièges courants

- Confondre intégrité et confidentialité.
- Utiliser une empreinte sans clé quand l'attaquant peut la recalculer.

## À retenir

- L'intégrité demande un contrôle dédié.
- La triade : confidentialité, intégrité, disponibilité.
- Pas de modification non autorisée.
