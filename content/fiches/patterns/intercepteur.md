---
mot: INTERCEPTEUR
titre: Intercepteur
niveau: 2
voir_aussi: [PROXY, FILTRE, ENVELOPPE]
docs:
  - titre: Wikipédia – Intercepteur
    url: https://en.wikipedia.org/wiki/Interceptor_pattern
defis:
  - affirmation: "Un intercepteur oblige à modifier chaque méthode surveillée."
    reponse: faux
    explication: "Il s'interpose autour des appels, sans les modifier."
    phrase: "Un intercepteur s'interpose avant ou après un appel."
  - affirmation: "Journaliser ou vérifier des droits sont des usages classiques d'un intercepteur."
    reponse: vrai
    explication: "Des traitements communs à beaucoup de méthodes."
    phrase: "Journaliser ou vérifier des droits sont des usages classiques."
---

## Définition

Un **intercepteur** s'**interpose** avant ou après un appel pour ajouter un traitement **commun** : journaliser, mesurer le temps, vérifier un droit. Les frameworks (Spring, Jakarta EE) en fabriquent avec des proxys.

## Analogie

Le contrôle de sécurité à l'aéroport : tous les passagers y passent, quelle que soit leur destination.

## En Java

```java
import java.lang.reflect.Proxy;

interface Service { String saluer(String nom); }

class Intercepteur {
    static Service chronometre(Service cible) {
        return (Service) Proxy.newProxyInstance(
            Service.class.getClassLoader(), new Class<?>[] { Service.class },
            (proxy, methode, args) -> {
                long debut = System.nanoTime();          // avant l'appel
                Object resultat = methode.invoke(cible, args);
                System.out.println(methode.getName() + " : " + (System.nanoTime() - debut) + " ns");   // après
                return resultat;
            });
    }
}
```

## Pièges courants

- Mettre du code métier dans un intercepteur : il doit rester un traitement commun.
- Oublier qu'un appel interne à l'objet (`this.methode()`) ne passe pas par l'intercepteur.

## À retenir

- Un intercepteur s'interpose avant ou après un appel.
- Journaliser ou vérifier des droits sont des usages classiques.
