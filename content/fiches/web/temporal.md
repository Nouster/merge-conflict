---
mot: TEMPORAL
titre: "Moteur de workflows durables"
niveau: 3
voir_aussi: [SHEDDING, OUTBOX]
docs:
  - titre: "Temporal – documentation"
    url: https://docs.temporal.io/
defis:
  - affirmation: "Après une panne, un workflow Temporal reprend à l'étape enregistrée."
    reponse: vrai
    explication: "L'historique des événements permet de reprendre où le workflow s'était arrêté."
    phrase: "Croire qu'un workflow Temporal repart du début après une panne : il reprend à l'étape enregistrée."
  - affirmation: "Un appel réseau placé directement dans un workflow est sans risque."
    reponse: faux
    explication: "Le workflow est rejoué : ces appels doivent être dans une activity."
    phrase: "Mettre un appel réseau ou de l'aléatoire directement dans le workflow, au lieu d'une activity."
---

## Définition

**Temporal** est une plateforme d'orchestration de workflows durables : le code d'un workflow reprend à l'étape enregistrée, même après une panne.

## Analogie

Un carnet de route : après un accident, le voyageur repart de la dernière étape notée, sans refaire les étapes déjà faites.

## En pratique

```javascript
export async function commander(id) {
  await reserverStock(id);
  await payer(id);
}
```

## Pièges courants

- Croire qu'un workflow Temporal repart du début après une panne : il reprend à l'étape enregistrée.
- Mettre un appel réseau ou de l'aléatoire directement dans le workflow, au lieu d'une activity.

## À retenir

- Le moteur rejoue l'historique d'événements pour reprendre un workflow.
- Une activity peut être réessayée sans rejouer les étapes déjà réussies.
