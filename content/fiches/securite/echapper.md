---
mot: ECHAPPER
titre: Échapper
niveau: 2
voir_aussi: [XSS, CSP]
docs:
  - titre: OWASP – Cross Site Scripting Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Une donnée échappée pour le HTML est sûre partout."
    reponse: faux
    explication: "Dans un attribut, une URL ou du JavaScript, les règles sont différentes."
    phrase: "Échapper pour le HTML et réutiliser la donnée dans une URL ou du JavaScript : chaque contexte a ses règles."
  - affirmation: "Un moteur de templates récent échappe en général les variables tout seul."
    reponse: vrai
    explication: "Il faut éviter les options qui désactivent cet échappement."
    phrase: "Les moteurs de templates le font tout seuls : ne pas le désactiver."
---

## Définition

**Échapper**, c'est transformer les caractères spéciaux d'une donnée pour qu'elle soit **affichée comme du texte** au lieu d'être interprétée : `<` devient `&lt;`, `"` devient `&quot;`. Les règles **dépendent du contexte** où la donnée arrive.

## Analogie

Mettre une citation entre guillemets dans un discours : on la lit, mais on ne l'exécute pas comme un ordre.

## En pratique

```javascript
const echapperHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
console.log(echapperHtml('<img src=x onerror="alert(1)">'));
// &lt;img src=x onerror=&quot;alert(1)&quot;&gt;
```

## Pièges courants

- Échapper pour le HTML et réutiliser la donnée dans une URL ou du JavaScript : chaque contexte a ses règles.
- Désactiver l'échappement du moteur de templates « pour afficher du gras » : on rouvre la porte au XSS.

## À retenir

- Afficher comme texte, pas interpréter.
- Les moteurs de templates le font tout seuls : ne pas le désactiver.
- Le bon échappement dépend du contexte.
