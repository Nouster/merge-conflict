---
mot: JSON
titre: JSON
niveau: 1
voir_aussi: [CORPS, API, ENTETE]
docs:
  - titre: MDN – Utiliser JSON
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON
  - titre: json.org – Introduction à JSON
    url: https://www.json.org/json-fr.html
defis:
  - affirmation: "En JSON, on peut écrire les clés entre guillemets simples."
    reponse: faux
    explication: "JSON exige des guillemets doubles, pour les clés comme pour les chaînes."
    phrase: "Mettre des guillemets simples ou des clés sans guillemets : JSON exige des guillemets doubles."
  - affirmation: "Une virgule après le dernier élément rend un JSON invalide."
    reponse: vrai
    explication: "Contrairement à JavaScript, JSON refuse la virgule finale."
    phrase: "Laisser une virgule après le dernier élément : le document est refusé."
---

## Définition

**JSON** (JavaScript Object Notation) est un **format texte** pour échanger des données : des objets `{ "clé": valeur }`, des tableaux `[ … ]`, des chaînes, des nombres, `true`, `false` et `null`. C'est le format le plus courant des API web.

## Analogie

Un formulaire aux cases étiquetées : chaque valeur a son nom, et une case peut contenir une liste ou un autre formulaire.

## En pratique

```json
{
  "id": 42,
  "titre": "Les Misérables",
  "disponible": true,
  "auteurs": ["Victor Hugo"],
  "editeur": null
}
```

## Pièges courants

- Mettre des guillemets simples ou des clés sans guillemets : JSON exige des guillemets doubles.
- Laisser une virgule après le dernier élément : le document est refusé.

## À retenir

- Objets, tableaux, chaînes, nombres, booléens, null.
- Clés entre guillemets doubles, pas de virgule finale.
