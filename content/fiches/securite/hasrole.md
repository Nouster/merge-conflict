---
mot: HASROLE
titre: hasRole
niveau: 2
voir_aussi: [RBAC, PREAUTHORIZE, ROLE]
docs:
  - titre: Spring Security – Authorize HTTP Requests
    url: https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html
defis:
  - affirmation: "`hasRole('ADMIN')` cherche une autorité nommée exactement `ADMIN`."
    reponse: faux
    explication: "Il ajoute le préfixe `ROLE_`."
    phrase: "`hasAuthority` compare le nom exact."
  - affirmation: "`hasAuthority` compare le nom exact, sans préfixe."
    reponse: vrai
    explication: "Utile pour les permissions fines."
    phrase: "`hasRole` ajoute le préfixe `ROLE_` tout seul."
---

## Définition

**hasRole** est une expression **Spring Security** qui teste si l'utilisateur possède un rôle : `hasRole('ADMIN')`. Elle ajoute toute seule le préfixe `ROLE_` et cherche donc l'autorité `ROLE_ADMIN`. Pour un nom exact, comme une permission, on utilise `hasAuthority`.

## Analogie

Un videur qui lit « VIP » mais cherche en fait le bracelet « ROLE_VIP ».

## En pratique

```http
GET /admin/rapports HTTP/1.1
Authorization: Bearer jeton-sans-role-admin

HTTP/1.1 403 Forbidden
```

## Pièges courants

- Enregistrer le rôle `ROLE_ADMIN` puis écrire `hasRole('ROLE_ADMIN')` : le préfixe est doublé.
- Utiliser `hasRole` pour une permission fine au lieu de `hasAuthority`.

## À retenir

- `hasRole` ajoute le préfixe `ROLE_` tout seul.
- `hasAuthority` compare le nom exact.
