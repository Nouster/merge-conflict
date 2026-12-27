---
mot: INJECT
titre: "Inject"
niveau: 2
voir_aussi: [BEAN, SERVICE]
docs:
  - titre: "Spring Framework"
    url: https://spring.io/projects/spring-framework
defis:
  - affirmation: "Une dépendance non déclarée dans le conteneur n'empêche jamais le démarrage."
    reponse: faux
    explication: "Le conteneur ne peut pas fournir ce qui n'est pas déclaré, et le démarrage échoue."
    phrase: "Une dépendance non déclarée dans le conteneur fait échouer le démarrage."
  - affirmation: "Injecter par le constructeur rend les dépendances explicites et les tests plus simples."
    reponse: vrai
    explication: "On voit d'un coup d'œil ce dont la classe a besoin, et un test peut fournir de faux objets."
    phrase: "Passer par le constructeur rend les dépendances explicites et les tests simples."
---

## Définition

**Injecter** une dépendance consiste à la fournir à une classe de l'extérieur, plutôt que de l'instancier soi-même avec new.

## Analogie

Le chef reçoit ses ingrédients livrés à la cuisine ; il ne va pas cultiver lui-même les légumes.

## En pratique

```text
class CommandeService {
    private final Stock stock;
    CommandeService(Stock stock) {
        this.stock = stock;
    }
}
```

## Pièges courants

- Une dépendance non déclarée dans le conteneur fait échouer le démarrage.
- Passer par le constructeur rend les dépendances explicites et les tests simples.

## À retenir

- Injection = on reçoit ses dépendances, on ne les crée pas.
- Le conteneur fournit les objets déclarés.
