---
mot: FUZZING
titre: Fuzzing
niveau: 3
voir_aussi: [PROPERTY, MUTATION, CHARGE]
docs:
  - titre: Google – OSS-Fuzz
    url: https://google.github.io/oss-fuzz/
defis:
  - affirmation: "Le fuzzing trouve en tournant longtemps, en continu."
    reponse: vrai
    explication: "Pas en une seule exécution."
    phrase: "Le lancer une seule fois : le fuzzing trouve en tournant longtemps, en continu."
  - affirmation: "Vérifier que le code ne plante pas suffit en fuzzing."
    reponse: faux
    explication: "Les mauvaises réponses silencieuses passent alors."
    phrase: "Ne vérifier que « ça ne plante pas » : les mauvaises réponses silencieuses passent."
---

## Définition

Le **fuzzing** envoie au programme des milliers d'**entrées aléatoires ou malformées** pour le faire planter. Il trouve les cas que personne n'avait imaginés : chaîne vide, caractères bizarres, nombres énormes. C'est une technique clé de la sécurité.

## Analogie

Laisser un enfant de deux ans appuyer sur tous les boutons d'une télécommande : il trouve en cinq minutes la combinaison qui fait tout bloquer.

## En Java

```java
import java.util.Random;
import org.junit.jupiter.api.Test;

class AgeTest {
    static int lireAge(String texte) {
        try {
            int age = Integer.parseInt(texte.trim());
            return age < 0 ? -1 : age;
        } catch (NumberFormatException e) {
            return -1;
        }
    }

    @Test
    void aucune_entree_ne_fait_planter() {
        Random hasard = new Random(7);
        for (int i = 0; i < 10_000; i++) {
            char[] octets = new char[hasard.nextInt(12)];
            for (int j = 0; j < octets.length; j++) octets[j] = (char) hasard.nextInt(128);
            lireAge(new String(octets)); // ne doit jamais lever d'exception
        }
    }
}
```

## Pièges courants

- Ne vérifier que « ça ne plante pas » : les mauvaises réponses silencieuses passent.
- Le lancer une seule fois : le fuzzing trouve en tournant longtemps, en continu.

## À retenir

- Des entrées folles pour faire planter le code.
- Trouve des failles de sécurité.
