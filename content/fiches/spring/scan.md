---
mot: SCAN
titre: Scan
niveau: 1
voir_aussi: [COMPONENT, APPLICATION, BEAN]
docs:
  - titre: Spring Framework – Classpath Scanning
    url: https://docs.spring.io/spring-framework/reference/core/beans/classpath-scanning.html
defis:
  - affirmation: "Le scan explore tout le disque à la recherche de classes."
    reponse: faux
    explication: "Il explore le paquet de la classe de départ et ses sous-paquets."
    phrase: "Placer une classe hors du paquet de départ : elle n'est pas trouvée, aucune erreur au démarrage."
  - affirmation: "`@SpringBootApplication` active déjà le scan."
    reponse: vrai
    explication: "Il part du paquet de la classe annotée."
    phrase: "Il part du paquet de la classe de départ."
---

## Définition

Le **scan** est le **parcours des paquets au démarrage** : Spring y trouve les classes annotées (`@Component`, `@Service`…) et en fait des beans.

## Analogie

Un recensement de quartier : l'agent frappe à toutes les portes d'une rue, mais pas aux rues voisines.

## En Java

```java
@SpringBootApplication     // scanne com.exemple.demo et dessous
public class DemoApplication { }
// com.exemple.autre.Horloge → hors du scan, ignorée
```

## Pièges courants

- Placer une classe hors du paquet de départ : elle n'est pas trouvée, aucune erreur au démarrage.
- Croire qu'on doit lister chaque classe : l'annotation suffit.

## À retenir

- Il part du paquet de la classe de départ.
- Hors du paquet = invisible.
