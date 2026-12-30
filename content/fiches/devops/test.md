---
mot: TEST
titre: "Test automatisé"
niveau: 1
voir_aussi: [SHELL, VERSION, BUILD]
docs:
  - titre: "docs.junit.org – Test automatisé"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un test échoue quand le comportement attendu change."
    reponse: vrai
    explication: "Il permet de modifier sans crainte."
    phrase: "Vérifie un comportement."
  - affirmation: "Un test qui ne peut pas échouer protège le code."
    reponse: faux
    explication: "Des tests lents sont vite contournés."
    phrase: "Un test qui passe toujours ne protège de rien."
---

## Définition

Un **test** automatisé vérifie un comportement et échoue s'il change. Il permet de modifier sans crainte.

## Analogie

L'alarme qui sonne si une porte reste ouverte.

## En pratique

```bash
npm test
```

## Pièges courants

- Un test qui passe toujours ne protège de rien.
- Des tests lents sont vite contournés.

## À retenir

- Vérifie un comportement.
- Lancé à chaque changement.
