---
mot: DATA
titre: Champ data des SSE
niveau: 3
voir_aussi: [SSE, STREAMING, JSON]
docs:
  - titre: MDN – Format d'un flux d'évènements
    url: https://developer.mozilla.org/fr/docs/Web/API/Server-sent_events/Using_server-sent_events#format_du_flux_dévènements
defis:
  - affirmation: "Un message SSE se termine par une seule fin de ligne."
    reponse: faux
    explication: "Il faut une ligne vide."
    phrase: "Un message SSE se termine par une ligne vide."
  - affirmation: "Le champ `data:` peut contenir du JSON."
    reponse: vrai
    explication: "Le client le parse ensuite."
    phrase: "Le champ `data:` peut contenir du JSON, lu ensuite par le client."
---

## Définition

Dans un flux SSE, chaque message porte son contenu dans un ou plusieurs champs **`data:`**, suivi d'une **ligne vide**. On y met souvent du **JSON**, que le client lit avec `JSON.parse`. D'autres champs existent : `event:`, `id:`, `retry:`.

## Analogie

Le corps d'une carte postale, après l'adresse.

## En pratique

```javascript
const flux = new EventSource("/scores");
flux.onmessage = (e) => {
  const score = JSON.parse(e.data);
  console.log(score.equipe, score.points);
};
```

## Pièges courants

- Oublier la ligne vide : le message n'est jamais livré.
- Envoyer un JSON sur plusieurs lignes sans préfixer chacune de `data:`.

## À retenir

- Le champ `data:` peut contenir du JSON, lu ensuite par le client.
- Un message SSE se termine par une ligne vide.
