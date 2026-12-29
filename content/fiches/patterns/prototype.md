---
mot: PROTOTYPE
titre: Prototype
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Prototype
  url: https://refactoring.guru/fr/design-patterns/prototype
defis:
- affirmation: Une copie superficielle partage les objets modifiables avec l'original.
  reponse: vrai
  explication: On copie un modèle au lieu de construire.
  phrase: On copie un modèle au lieu de construire.
- affirmation: Copier les références suffit à rendre la copie indépendante.
  reponse: faux
  explication: Dupliquer aussi ces objets.
  phrase: 'Copier seulement les références d''objets modifiables : dupliquer aussi ces objets.'
---

## Définition

Le patron Prototype **crée de nouveaux objets en copiant un exemplaire existant**. On évite de refaire une configuration coûteuse et de dépendre de la classe concrète.

## Analogie

Photocopier un formulaire prérempli plutôt que le recopier à la main.

## En Java

```java
class Demo {
    record Orc(String weapon, int hp) {
        Orc copy() { return new Orc(weapon, hp); } // clone du modèle
    }
    public static void main(String[] args) {
        System.out.println(new Orc("hache", 80).copy());
    }
}
```

## Pièges courants

- Copier seulement les références d'objets modifiables : dupliquer aussi ces objets.
- Croire que clone suffit toujours : écrire une copie explicite et maîtrisée.

## À retenir

- On copie un modèle au lieu de construire.
- Attention à la copie superficielle.
