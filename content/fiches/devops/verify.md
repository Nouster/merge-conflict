---
mot: VERIFY
titre: "Phase verify"
niveau: 1
voir_aussi: [PIP, TAR, BINARY]
docs:
  - titre: "Apache Maven – Phase verify"
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "`verify` vient après `package` dans le cycle Maven."
    reponse: vrai
    explication: "La phase **verify** de Maven contrôle le paquet, notamment avec les tests d'intégration."
    phrase: "Contrôle du paquet."
  - affirmation: "`mvn test` lance aussi les tests d'intégration après le paquet."
    reponse: faux
    explication: "Lancer `install` en CI est souvent inutile."
    phrase: "`mvn test` s'arrête avant `package` : les tests d'intégration ne tournent pas."
---

## Définition

La phase **verify** de Maven contrôle le paquet, notamment avec les tests d'intégration.

## Analogie

Le contrôle qualité avant l'entrepôt.

## En pratique

```bash
mvn -B verify
```

## Pièges courants

- `mvn test` s'arrête avant `package` : les tests d'intégration ne tournent pas.
- Lancer `install` en CI est souvent inutile.

## À retenir

- Contrôle du paquet.
- Juste avant `install`.
