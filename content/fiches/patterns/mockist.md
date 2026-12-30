---
mot: MOCKIST
titre: Mockist (style de TDD)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Mockist (style de TDD)
  url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
- affirmation: Un test mockist contrôle les appels faits aux collaborateurs.
  reponse: vrai
  explication: Le mockist vérifie le comportement.
  phrase: Le mockist vérifie le comportement.
- affirmation: Il faut simuler même les objets valeur les plus simples.
  reponse: faux
  explication: Utiliser les vrais objets quand ils sont simples.
  phrase: 'Simuler aussi les objets valeur : utiliser les vrais objets quand ils sont simples.'
---

## Définition

Le style mockist **teste un objet en vérifiant ses appels à des doublures de ses collaborateurs**. Il guide la conception des interfaces, mais lie les tests à la façon de faire.

## Analogie

Juger un assistant sur les coups de fil qu'il passe plutôt que sur le dossier rendu.

## En Java

```java
import java.util.*;

class Demo {
    interface Mailer { void send(String to); }
    public static void main(String[] args) {
        List<String> calls = new ArrayList<>();
        Mailer mock = calls::add; // on vérifie l'interaction
        mock.send("a@b.fr");
        if (!calls.equals(List.of("a@b.fr"))) throw new AssertionError(); }
}
```

## Pièges courants

- Simuler aussi les objets valeur : utiliser les vrais objets quand ils sont simples.
- Vérifier chaque appel interne : ne vérifier que les interactions qui comptent.

## À retenir

- Le mockist vérifie le comportement.
- Le style classique vérifie surtout l'état.
