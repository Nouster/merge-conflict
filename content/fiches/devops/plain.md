---
mot: PLAIN
titre: "Sortie de build simple"
niveau: 3
voir_aussi: [PROPERTIES, CERT, MASKED]
docs:
  - titre: "Docker Docs – Sortie de build simple"
    url: https://docs.docker.com/reference/cli/docker/buildx/build/
defis:
  - affirmation: "`--progress=plain` affiche des logs complets."
    reponse: vrai
    explication: "L'option **plain** de BuildKit affiche tous les logs de build en texte."
    phrase: "Logs détaillés."
  - affirmation: "Le base64 chiffre les secrets."
    reponse: faux
    explication: "Des logs complets peuvent exposer des valeurs."
    phrase: "Base64 n'est pas du chiffrement : un secret encodé reste lisible."
---

## Définition

L'option **plain** de BuildKit affiche tous les logs de build en texte.

## Analogie

Le journal complet au lieu du résumé.

## En pratique

```bash
docker build --progress=plain --no-cache .
```

## Pièges courants

- Base64 n'est pas du chiffrement : un secret encodé reste lisible.
- Des logs complets peuvent exposer des valeurs.

## À retenir

- Logs détaillés.
- Pour diagnostiquer.
