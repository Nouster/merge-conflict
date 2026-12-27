---
mot: UNIT
titre: "Test unitaire"
niveau: 2
voir_aussi: ["STUB", "DRIVER"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un test unitaire n'a pas besoin de démarrer le contexte Spring."
    reponse: vrai
    explication: "Il instancie la classe directement avec des dépendances simulées."
    phrase: "Rapide et isolé, il localise l'erreur."
  - affirmation: "Un test unitaire doit toujours lancer un serveur HTTP."
    reponse: faux
    explication: "Il teste une classe seule, sans serveur."
    phrase: "Un test qui démarre Spring devient un test d'intégration."
---

## Définition

Test qui vérifie **une seule classe** en isolation, ses dépendances étant remplacées, **sans démarrer le contexte Spring**.

## Analogie

Comme tester un moteur seul sur un banc d'essai, sans la voiture.

## En Java

```java
@Test
void calculeLeTotal() {
    Panier panier = new Panier(); // classe testée seule, sans contexte Spring
    assertEquals(0, panier.total());
}
```

## Pièges courants

- Un test qui démarre Spring devient un test d'intégration.
- Le test unitaire ne vérifie pas la base de données.

## À retenir

- Rapide et isolé, il localise l'erreur.
- Mockito remplace les dépendances.
