# Sanitize HTML

`elemento-safehtml` cleans untrusted HTML and returns it as `SafeHtml`, ready for `html(SafeHtml)`. Sanitizing is delegated
to [DOMPurify](https://github.com/cure53/DOMPurify). You decide what survives: every caller defines its own allow-list.

Use it whenever HTML comes from a source you don't control: translations, Markdown rendered in the browser, server
responses, user input.

## Setup

Add the Maven dependency (the version comes from the [BOM](/get-started)):

```xml
<dependency>
    <groupId>org.jboss.elemento</groupId>
    <artifactId>elemento-safehtml</artifactId>
</dependency>
```

If you're using GWT, inherit from `org.jboss.elemento.SafeHtml`:

```xml
<module>
    <inherits name="org.jboss.elemento.SafeHtml"/>
</module>
```

DOMPurify itself is **not** bundled in the jar. It is an npm peer dependency, so you pick the version and get security
fixes without waiting for an Elemento release. Install it together with the small helper package
[`@elemento-java/safehtml`](https://www.npmjs.com/package/@elemento-java/safehtml):

```
npm install @elemento-java/safehtml dompurify
```

and import the helper in your JavaScript entry point, before your GWT or J2CL application starts:

```js
import "@elemento-java/safehtml";
```

The helper makes DOMPurify available as global `DOMPurify`, which is where Elemento expects it. If the global is missing,
`Sanitizer.sanitize(...)` throws an `IllegalStateException` that tells you what to import.

::: tip Using elemento-i18n?
[`@elemento-java/i18n`](/i18n#setup) already depends on `@elemento-java/safehtml` and imports it. If your
application imports `@elemento-java/i18n`, you only need `dompurify`, not this helper.
:::

## Usage

```java
import org.gwtproject.safehtml.shared.SafeHtml;
import org.jboss.elemento.safehtml.Sanitizer;
import org.jboss.elemento.safehtml.SanitizerConfig;

import static org.jboss.elemento.Elements.div;
import static org.jboss.elemento.safehtml.SanitizerConfig.sanitizerConfig;

// A narrow allow-list for short rich text
SanitizerConfig richText = sanitizerConfig()
        .allowedTags("b", "strong", "em", "code", "br", "a")
        .allowedAttributes("href", "target")
        .allowDataAttributes(false)
        .allowAriaAttributes(false)
        .allowedUriRegexp("^(?:https?:|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))", "i")
        .build();

SafeHtml html = Sanitizer.sanitize(untrustedHtml, richText);
div().html(html);
```

With this configuration:

| Input                                     | Output                                   |
| ----------------------------------------- | ---------------------------------------- |
| `<img src=x onerror=alert(1)><b>bold</b>` | `<b>bold</b>`                            |
| `<a href="javascript:alert(1)">js</a>`    | `<a>js</a>`                              |
| `<a href="mailto:a@b.c">mail</a>`         | `<a>mail</a>`                            |
| `<b data-x="1" aria-label="y">attrs</b>`  | `<b>attrs</b>`                           |
| `<a href="https://example.com">link</a>`  | `<a href="https://example.com">link</a>` |
| `<a href="/relative/path">link</a>`       | `<a href="/relative/path">link</a>`      |

`Sanitizer.sanitize(html)` without a configuration uses the DOMPurify defaults, which remove scripts and event handlers
but keep most formatting.

## Configuration

`SanitizerConfig` is immutable. Build it once and reuse it. Every option is optional; options you don't set keep the
DOMPurify defaults.

| Builder method                      | DOMPurify option          | Notes                                                   |
| ----------------------------------- | ------------------------- | ------------------------------------------------------- |
| `allowedTags(String...)`            | `ALLOWED_TAGS`            | An empty list allows no tags at all                     |
| `allowedAttributes(String...)`      | `ALLOWED_ATTR`            | An empty list allows no attributes at all               |
| `forbiddenTags(String...)`          | `FORBID_TAGS`             | Wins over allowed tags                                  |
| `forbiddenAttributes(String...)`    | `FORBID_ATTR`             | Wins over allowed attributes                            |
| `allowDataAttributes(boolean)`      | `ALLOW_DATA_ATTR`         | DOMPurify allows `data-*` by default                    |
| `allowAriaAttributes(boolean)`      | `ALLOW_ARIA_ATTR`         | DOMPurify allows `aria-*` by default                    |
| `allowedUriRegexp(source[, flags])` | `ALLOWED_URI_REGEXP`      | JavaScript regexp syntax, tested against URI attributes |
| `allowUnknownProtocols(boolean)`    | `ALLOW_UNKNOWN_PROTOCOLS` |                                                         |
| `keepContent(boolean)`              | `KEEP_CONTENT`            | Keep the text of removed elements (default `true`)      |

::: warning DOMPurify defaults are permissive
`data-*` and `aria-*` attributes, and `mailto:`, `tel:` and other URI schemes pass **even when you set allowed
attributes**. Turn them off explicitly, as in the example above, if you need a narrow allow-list.
:::

## Unit Tests on the JVM

`Sanitizer` also runs on the JVM, so shared code that uses it can be unit-tested. DOMPurify is not available there, so
the HTML is returned **unchanged**. This exists for tests only: never render `SafeHtml` produced on the JVM.
