---
mot: TOGGLE
titre: Feature toggle
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Feature toggle
  url: https://martinfowler.com/articles/feature-toggles.html
defis:
- affirmation: Un toggle permet de livrer du code en le laissant désactivé.
  reponse: vrai
  explication: Déployer n'est pas activer.
  phrase: Déployer n'est pas activer.
- affirmation: Un toggle devenu inutile peut rester sans coût.
  reponse: faux
  explication: Les supprimer dès qu'ils sont inutiles.
  phrase: 'Laisser les interrupteurs après le lancement : les supprimer dès qu''ils sont inutiles.'
---

## Définition

Un feature toggle est **un interrupteur qui active ou coupe une fonctionnalité sans redéployer**. Il sépare la mise en production du code de son ouverture aux utilisateurs.

## Analogie

Des guirlandes déjà installées, qu'on allume le jour de la fête.

## En Java

```java
class Demo {
    static String cart(boolean newCartEnabled) {
        return newCartEnabled ? "nouveau panier" : "ancien panier"; // interrupteur
    }
    public static void main(String[] args) {
        System.out.println(cart(Boolean.getBoolean("newCart")));
    }
}
```

## Pièges courants

- Laisser les interrupteurs après le lancement : les supprimer dès qu'ils sont inutiles.
- Tester seulement l'état activé : tester les deux chemins.

## À retenir

- Déployer n'est pas activer.
- Un toggle temporaire doit être retiré.
