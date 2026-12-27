---
mot: SAVE
titre: "Vérifier un enregistrement"
niveau: 1
voir_aussi: [MOCK, DATA, CREATE, DELETE]
docs:
  - titre: "pytest – Fixtures"
    url: https://docs.pytest.org/en/stable/how-to/fixtures.html
defis:
  - affirmation: "Relire la donnée prouve qu'elle a été enregistrée."
    reponse: vrai
    explication: "C'est la preuve la plus directe."
    phrase: "On relit la donnée pour prouver qu'elle a été enregistrée."
  - affirmation: "Un test peut écrire dans la base de production."
    reponse: faux
    explication: "On utilise une base jetable ou une doublure."
    phrase: "Un test n'écrit jamais dans la base de production."
---

## Définition

Enregistrer (**save**) consiste à **conserver des données** pour les retrouver plus tard, dans un fichier ou une base. Un test le vérifie en relisant ce qui a été écrit, ou en contrôlant que la demande a bien été faite.

## Analogie

Déposer une lettre au guichet, puis demander à voir le reçu.

## En pratique

```javascript
test('save garde la commande', () => {
  const base = new Map();
  const save = (commande) => base.set(commande.id, commande);
  save({ id: 1, total: 30 });
  expect(base.get(1).total).toBe(30); // on relit ce qui a été écrit
});
```

## Pièges courants

- Vérifier seulement qu'aucune erreur n'est levée, sans relire la donnée.
- Écrire dans la vraie base de production pendant un test.

## À retenir

- On relit la donnée pour prouver qu'elle a été enregistrée.
- Un test n'écrit jamais dans la base de production.
