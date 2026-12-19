---
mot: INJECTION
titre: Injection
niveau: 1
voir_aussi: [IOC, AUTOWIRED, BEAN, INVERSION]
docs:
  - titre: Spring Framework – Dependency Injection
    url: https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html
defis:
  - affirmation: "Avec l'injection, la classe crée ses dépendances elle-même."
    reponse: faux
    explication: "Le conteneur les lui fournit."
    phrase: "Écrire `new Horloge()` dans la classe : on perd l'injection et la facilité de test."
  - affirmation: "L'injection par constructeur est la forme conseillée."
    reponse: vrai
    explication: "Dépendances obligatoires, champs `final`."
    phrase: "La classe reçoit ses dépendances."
---

## Définition

L'**injection de dépendances** consiste à **recevoir ses collaborateurs de l'extérieur** plutôt que de les créer. En Spring, le conteneur passe les beans nécessaires, de préférence par le constructeur.

## Analogie

Un cuisinier à qui l'on apporte les ingrédients, au lieu qu'il aille au marché.

## En Java

```java
@Service
class Facture {
    private final Horloge horloge;
    Facture(Horloge horloge) { this.horloge = horloge; }   // reçue
}
```

## Pièges courants

- Écrire `new Horloge()` dans la classe : on perd l'injection et la facilité de test.
- Injecter par champ privé partout : plus difficile à tester qu'un constructeur.

## À retenir

- La classe reçoit ses dépendances.
- Constructeur d'abord.
