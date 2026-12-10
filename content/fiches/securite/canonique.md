---
mot: CANONIQUE
titre: Forme canonique
niveau: 2
voir_aussi: [TRAVERSAL, ASSAINIR, DENYLIST]
docs:
  - titre: OWASP – Input Validation Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
defis:
  - affirmation: "On peut vérifier une saisie avant de la décoder."
    reponse: faux
    explication: "On décode d'abord, puis on vérifie."
    phrase: "On décode et normalise d'abord, puis on vérifie."
  - affirmation: "`..%2f`, `..%252f` et `../` doivent être ramenés à la même forme."
    reponse: vrai
    explication: "Avant tout contrôle."
    phrase: "Toutes les écritures d'une même valeur doivent être ramenées à une seule."
---

## Définition

Mettre une saisie sous **forme canonique**, c'est la ramener à **une seule écriture** avant de la vérifier : décoder `%2f`, résoudre `..`, normaliser les accents Unicode. Sinon, un contrôle qui cherche `../` laisse passer `..%2f` ou un double encodage.

## Analogie

Ramener « 1/2 », « 0,5 » et « 50 % » à la même valeur avant de comparer.

## En Java

```java
import java.nio.file.Path;

class Exemple {
    static Path fichier(Path racine, String nom) {
        Path p = racine.resolve(nom).normalize();             // forme canonique : « .. » résolu
        if (!p.startsWith(racine)) throw new SecurityException("hors du dossier");
        return p;
    }
}
```

## Pièges courants

- Vérifier la saisie, puis la décoder une seconde fois plus loin.
- Comparer des chemins sans les normaliser.

## À retenir

- On décode et normalise d'abord, puis on vérifie.
- Toutes les écritures d'une même valeur doivent être ramenées à une seule.
