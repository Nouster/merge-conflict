---
mot: DEMARRAGE
titre: Démarrage du contexte
niveau: 3
voir_aussi: [TEST, TRANCHE, RAPIDE]
docs:
  - titre: Spring Framework – Cache du contexte
    url: https://docs.spring.io/spring-framework/reference/testing/testcontext-framework/ctx-management/caching.html
defis:
  - affirmation: "Chaque classe `@SpringBootTest` redémarre forcément Spring."
    reponse: faux
    explication: "Spring réutilise le contexte d'une configuration identique."
    phrase: "Spring réutilise le contexte d'une configuration identique."
  - affirmation: "Ajouter un `@MockitoBean` différent dans une classe force un nouveau démarrage."
    reponse: vrai
    explication: "La configuration n'est plus la même."
    phrase: "Chaque variation de configuration force un nouveau démarrage."
---

## Définition

Le **démarrage** du contexte Spring prend souvent plusieurs **secondes**. Spring le **met en cache** et le réutilise pour les classes qui ont **exactement** la même configuration. Chaque variation (profil, mock, propriété) coûte un nouveau démarrage.

## Analogie

Allumer un vieux four : long à chauffer, alors on enchaîne les fournées sans l'éteindre.

## En pratique

```bash
# Repérer les redémarrages dans les journaux des tests
mvn test | grep -c "Started .* in"
# Beaucoup de lignes ? Des classes ont des configurations différentes.
```

## Pièges courants

- Donner à chaque classe sa petite variante de configuration : chacune redémarre Spring.
- Mettre `@DirtiesContext` partout : il jette le contexte en cache.

## À retenir

- Spring réutilise le contexte d'une configuration identique.
- Chaque variation de configuration force un nouveau démarrage.
