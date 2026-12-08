---
mot: ADAPTATEUR
titre: Adaptateur
niveau: 1
voir_aussi: [FACADE, DECORATEUR, STRUCTURE]
docs:
  - titre: Refactoring.Guru – Adaptateur
    url: https://refactoring.guru/fr/design-patterns/adapter
defis:
  - affirmation: "Un adaptateur est le bon endroit pour mettre de la logique métier."
    reponse: faux
    explication: "Il doit seulement traduire."
    phrase: "Mettre de la logique métier dans l'adaptateur : il doit seulement traduire."
  - affirmation: "L'adaptateur traduit une interface, la façade simplifie."
    reponse: vrai
    explication: "Ne pas les confondre."
    phrase: "Confondre avec la Façade, qui simplifie plutôt qu'elle ne traduit."
---

## Définition

L'**Adaptateur** fait collaborer deux classes aux interfaces **incompatibles** : il implémente l'interface attendue et traduit chaque appel vers la classe existante. Très utile pour intégrer une bibliothèque externe sans la laisser se répandre dans tout le code.

## Analogie

Un adaptateur de prise en voyage : l'appareil et la prise murale ne changent pas, l'adaptateur fait la traduction entre les deux.

## En Java

```java
// Interface attendue par notre application
interface Thermometre {
    double celsius();
}

// Classe d'une bibliothèque externe, qu'on ne peut pas modifier
class CapteurAmericain {
    double lireFahrenheit() { return 68.0; }
}

// L'adaptateur traduit les appels
class CapteurAdapte implements Thermometre {
    private final CapteurAmericain capteur;

    CapteurAdapte(CapteurAmericain capteur) {
        this.capteur = capteur;
    }

    @Override
    public double celsius() {
        return (capteur.lireFahrenheit() - 32) * 5 / 9;
    }
}

// Thermometre t = new CapteurAdapte(new CapteurAmericain()); t.celsius(); → 20.0
```

## Pièges courants

- Mettre de la logique métier dans l'adaptateur : il doit seulement traduire.
- Adapter seulement une partie de l'interface et lever des exceptions pour le reste.
- Confondre avec la Façade, qui simplifie plutôt qu'elle ne traduit.

## À retenir

- Traduit une interface en une autre.
- Isole les bibliothèques externes.
- Fin et sans logique métier.
