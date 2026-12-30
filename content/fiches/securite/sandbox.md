---
mot: SANDBOX
titre: "Bac à sable (sandbox)"
niveau: 3
voir_aussi: [ISOLATE, REVOKE, LATERAL]
docs:
  - titre: "MDN – iframe"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe
defis:
  - affirmation: "Un `<iframe sandbox>` sans valeur peut exécuter des scripts."
    reponse: faux
    explication: "Tout est interdit tant qu'on ne l'autorise pas."
    phrase: "`sandbox` seul bloque tout, on autorise ensuite au cas par cas."
  - affirmation: "Un malware peut se faire passer pour inoffensif dans un bac à sable."
    reponse: vrai
    explication: "Certains attendent ou détectent la machine virtuelle."
    phrase: "Croire un fichier sain parce que rien ne s'est passé : certains malwares attendent."
---

## Définition

Un **sandbox** (bac à sable) est un **environnement isolé** aux droits limités : on y exécute un contenu non fiable sans qu'il puisse atteindre le reste du système. Exemples : `<iframe sandbox>`, ou une machine virtuelle jetable pour observer un fichier suspect.

## Analogie

La boîte à gants d'un laboratoire : on manipule le produit dangereux sans le toucher.

## En pratique

```html
<!-- scripts permis, mais ni formulaires ni accès à la page parente -->
<iframe src="https://widget.exemple/" sandbox="allow-scripts"></iframe>
```

## Pièges courants

- Mettre `allow-scripts` et `allow-same-origin` sur un contenu de sa propre origine : il peut retirer le bac à sable.
- Croire un fichier sain parce que rien ne s'est passé : certains malwares attendent.

## À retenir

- On isole ce à quoi on ne fait pas confiance.
- `sandbox` seul bloque tout, on autorise ensuite au cas par cas.
