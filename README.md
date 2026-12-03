# Elemento Documentation

Source of the Elemento documentation, available at https://elemento-java.github.io/

The site is built with [VitePress](https://vitepress.dev/). The [deploy workflow](.github/workflows/deploy.yml)
adds the API documentation and the samples from the latest [Elemento release](https://github.com/elemento-java/elemento/releases)
and publishes everything to GitHub Pages. The Elemento release workflow triggers a new deployment after each release.

## Local development

```shell
pnpm install
pnpm docs:dev
```

Code snippets show the current Elemento version. The deploy workflow replaces all `<version>` elements with the latest release version, so there's no need to update them manually.
