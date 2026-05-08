# Recrutement RH Frontend

Frontend Angular du projet PFA **Système Intelligent de Recrutement - AI + Microservices**.

## Technologies

- Angular 21
- TypeScript
- Bootstrap 5
- Bootstrap Icons
- Angular Router
- Reactive Forms
- HttpClient
- RxJS

## Installation

```bash
npm install
```

## Lancement

```bash
ng serve
```

ou :

```bash
npm start
```

Frontend :

```text
http://localhost:4200
```

Backend :

```text
http://localhost:8081
```

Swagger backend :

```text
http://localhost:8081/swagger-ui/index.html
```

## Build

```bash
npm run build
```

## Structure

```text
src/app
├── core
│   ├── guards
│   ├── interceptors
│   ├── models
│   └── services
├── layout
│   ├── footer
│   ├── main-layout
│   ├── navbar
│   └── sidebar
└── pages
    ├── applications
    ├── auth
    ├── candidate-profiles
    ├── chatbot
    ├── dashboard
    ├── errors
    ├── job-offers
    └── users
```

## Rôles

- `ADMIN` : dashboard, utilisateurs, offres, candidatures, chatbot
- `RECRUTEUR` : dashboard, offres, candidatures reçues, profils candidats, chatbot
- `CANDIDAT` : dashboard, offres disponibles, mes candidatures, profil, chatbot

## Configuration API

L'URL backend est définie dans :

```text
src/environments/environment.ts
```

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8081/api'
};
```

## CORS

Si le navigateur bloque les appels API, le backend Spring Boot doit autoriser l'origine :

```text
http://localhost:4200
```

Une configuration CORS globale pourra être ajoutée côté backend dans une prochaine étape.

## Pages principales

- `/login`
- `/register`
- `/dashboard`
- `/admin/dashboard`
- `/recruiter/dashboard`
- `/candidate/dashboard`
- `/users`
- `/job-offers`
- `/public-job-offers`
- `/candidate-profiles`
- `/applications`
- `/my-applications`
- `/chatbot`
