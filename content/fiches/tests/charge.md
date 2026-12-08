---
mot: CHARGE
titre: Test de charge
niveau: 3
voir_aussi: [PYRAMIDE, FLAKY, INTEGRATION]
docs:
  - titre: Apache JMeter
    url: https://jmeter.apache.org/
  - titre: Gatling – Documentation
    url: https://docs.gatling.io/
defis:
  - affirmation: "Un test de charge sur un poste de développeur reflète la production."
    reponse: faux
    explication: "Les chiffres ne disent rien de la production."
    phrase: "Tester la charge sur un poste de développeur : les chiffres ne disent rien de la production."
  - affirmation: "En test de charge, on regarde les percentiles, pas seulement la moyenne."
    reponse: vrai
    explication: "Le 95e et le 99e montrent les utilisateurs lents."
    phrase: "Regarder les percentiles, pas seulement la moyenne."
---

## Définition

Un **test de charge** mesure comment l'application se comporte avec **beaucoup d'utilisateurs en même temps** : temps de réponse, erreurs, consommation mémoire. On le distingue du **test de stress** (pousser au-delà des limites pour voir où ça casse). En Java, on utilise JMeter ou Gatling ; un test JUnit peut aussi vérifier qu'un composant tient des accès concurrents.

## Analogie

Ouvrir les portes d'un magasin pour les soldes : un rayon qui fonctionne avec dix clients peut s'effondrer avec mille.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;

class CompteurVisites {
    private final AtomicInteger visites = new AtomicInteger(); // un int simple perdrait des visites
    void visiter() { visites.incrementAndGet(); }
    int total() { return visites.get(); }
}

class CompteurVisitesTest {
    @Test
    void tientMilleAccesSimultanes() throws Exception {
        CompteurVisites compteur = new CompteurVisites();
        ExecutorService pool = Executors.newFixedThreadPool(50);
        for (int i = 0; i < 1000; i++) pool.submit(compteur::visiter);
        pool.shutdown();
        pool.awaitTermination(5, TimeUnit.SECONDS);
        assertEquals(1000, compteur.total());
    }
}
```

## Pièges courants

- Tester la charge sur un poste de développeur : les chiffres ne disent rien de la production.
- Mesurer seulement la moyenne : regarder aussi les percentiles (95e, 99e).
- Lancer un test de charge contre la production sans prévenir personne.

## À retenir

- Beaucoup d'utilisateurs simultanés : temps de réponse et erreurs.
- Environnement proche de la production.
- Regarder les percentiles, pas seulement la moyenne.
