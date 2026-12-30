---
mot: NESTED
titre: NESTED
niveau: 1
voir_aussi: [OBJECT, PROPERTY]
docs:
  - titre: "MDN – Travailler avec des objets"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
defis:
  - affirmation: "Lire un niveau sous un niveau absent provoque une erreur."
    reponse: vrai
    explication: "Par exemple, undefined n'a pas de propriété ville."
    phrase: "Lire adresse.ville sans vérifier que adresse existe : undefined.ville lève une TypeError."
  - affirmation: "Une clé d'objet imbriqué peut être oubliée sans conséquence."
    reponse: faux
    explication: "Une virgule manquante rend le JSON invalide, et une clé absente casse la lecture."
    phrase: "Oublier une virgule entre deux niveaux : le JSON devient invalide."
---

## Définition

Une structure **imbriquée** est placée à l'intérieur d'une autre : un objet dans un objet, ou un tableau dans un objet. On y accède en enchaînant les clés, comme utilisateur.adresse.ville.

## Analogie

Des poupées russes : une boîte dans une boîte, à ouvrir niveau par niveau.

## En pratique

```json
{
  "utilisateur": {
    "nom": "Ada",
    "adresse": { "ville": "Lyon" }
  }
}
```

## Pièges courants

- Lire adresse.ville sans vérifier que adresse existe : undefined.ville lève une TypeError.
- Oublier une virgule entre deux niveaux : le JSON devient invalide.

## À retenir

- Chaque niveau s'atteint par une clé de plus.
- Un niveau manquant fait échouer la lecture du suivant.
