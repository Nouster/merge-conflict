---
mot: DENYLIST
titre: Liste d'interdits
niveau: 2
voir_aussi: [ALLOWLIST, ASSAINIR, XSS]
docs:
  - titre: OWASP – Input Validation Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
defis:
  - affirmation: "Une liste d'interdits bien faite bloque toutes les attaques."
    reponse: faux
    explication: "Il existe toujours une variante oubliée."
    phrase: "Une liste d'interdits a toujours une variante oubliée."
  - affirmation: "Une liste d'autorisations est plus sûre qu'une liste d'interdits."
    reponse: vrai
    explication: "Ce qui n'est pas prévu est refusé."
    phrase: "Une liste d'autorisations est plus sûre."
---

## Définition

Une **denylist** (liste d'interdits) bloque des motifs connus comme dangereux : `<script>`, `DROP`, `../`. Elle est **toujours incomplète** : l'attaquant trouve une variante (`<img onerror>`, majuscules, encodage). On lui préfère une **allowlist**, qui n'accepte que ce qui est prévu.

## Analogie

Un videur qui refuse les gens en baskets rouges : il suffit de venir en baskets bleues.

## En Java

```java
import java.util.Set;

class Exemple {
    static final Set<String> TRIS = Set.of("titre", "date", "prix");

    static String colonneDeTri(String saisie) {
        if (!TRIS.contains(saisie)) throw new IllegalArgumentException("tri inconnu");  // autoriser, pas interdire
        return saisie;
    }
}
```

## Pièges courants

- Bloquer `<script>` et croire le XSS réglé.
- Ajouter des motifs à la liste à chaque nouvelle attaque, sans fin.

## À retenir

- Une liste d'interdits a toujours une variante oubliée.
- Une liste d'autorisations est plus sûre.
