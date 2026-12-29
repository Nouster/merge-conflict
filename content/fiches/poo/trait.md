---
mot: TRAIT
titre: Trait
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Trait
  url: https://docs.scala-lang.org/tour/traits.html
defis:
- affirmation: Une même classe Scala peut intégrer plusieurs traits.
  reponse: vrai
  explication: Un trait partage du code sans lien de parenté.
  phrase: Un trait partage du code sans lien de parenté.
- affirmation: Un trait Scala s'instancie directement avec new, sans classe ni corps.
  reponse: faux
  explication: Il faut une classe qui l'intègre.
  phrase: 'Croire qu''un trait s''instancie seul : il faut une classe qui l''intègre.'
---

## Définition

Bloc réutilisable de méthodes qu'une classe **intègre en plus de son héritage**. Il sert à partager un comportement entre des classes sans lien de parenté.

## Analogie

Une option ajoutée à des véhicules différents : le même attelage sert à une voiture et à un camion.

## En pratique

```text
// Scala
trait Volant {
  def voler(): String = "je vole"   // comportement partagé
}
class Animal
class Canard extends Animal with Volant
```

## Pièges courants

- Croire qu'un trait s'instancie seul : il faut une classe qui l'intègre.
- Croire que Java a un mot-clé pour cela : il propose des interfaces avec méthodes default.

## À retenir

- Un trait partage du code sans lien de parenté.
- Une classe peut en intégrer plusieurs.
