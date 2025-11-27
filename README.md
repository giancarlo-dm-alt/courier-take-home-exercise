## Description

Courier Take-Home exercise API built in NestJS and Fastify.

> When I was finalizing the exercise something crossed my mind and made me feel that I did not
> understood correctly what should have been built. In the past I had built components library for 
> React and Angular, but had never worked with Web Components, although I knew the concept. For me
> the sales point of web components is to allow devs build components using their preferred 
> tools/libraries/frameworks and export them in a framework-agnostic manner so anyone can consume 
> it.
> 
> What I ended up doing:
> - 4 project in workspace: API, lib-web, lib-react, playground.
> - API:
>   - NestJS server.
>   - Header API KEY auth
>   - Custom serializer
>   - E2E tests with Vitest (i.e. controller tests).
> - lib-web: 
>   - Using React created the NotificationFeed component.
>   - Exposed NotificationFeed component as a web component encapsulated with ShadowDom.
>   - Built a generic way to expose web component with lazy loading. 
>     - Not perfect, faced some issues with Vite, specially loading CSS that required me to do 
>       workarounds. Dealing with bundlers isn't my strongest skill.
> - lib-react:
>   - Import the web-component and wrap it in a React component.
>     - It's *odd* because we already have a React component that can be exported on the lib-web.
> - playground:
>   - A place to test stuff. 
>
> What maybe the exercise really proposed and I missed the point:
> - Build a ***pure*** JS + HTML + CSS application and export as Web Component.
>   - Seems unlikely because it would make development of complex components trickier and
>     we would lose the power and agility that React provides us.
> - The wrapper in React would allow easy property binding in `camelCase` style and support complex
>  types in bindings.
>   - The wrapper would then only manage the binding part by deciding how to set them, either via
>   attributes or element properties depending on the type of the value.
>   - Complex types such as objects/arrays would use element properties and number/strings would be
>     attribute binding and the wrapper would do the proper conversion.
>
> I hope that at least I could prove that I have the necessary skills to take on the challenges at
> Courier.
 
## Project setup

In order to run the back-end and the front-end following steps

### Back-end

In a new terminal do:
```bash
$ cd api
$ pnpm install
$ pnpm run start
```

To run tests

```bash
$ cd api
$ pnpm install
$ pnpm run test:e2e
```

See additional instructions on `api/README.md`

### Web Component Package

Compile the lib:
```bash
$ cd lib-web
$ pnpm install
$ pnpm run build
```

### React Package

Compile the lib:
```bash
$ cd lib-react
$ pnpm install
$ pnpm run build
```

### Playground

Run:
```bash
$ cd playground
$ pnpm install
$ pnpm run dev
```
