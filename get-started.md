# Get started

Elemento is available in [Maven Central](https://search.maven.org/search?q=g:org.jboss.elemento%20AND%20a:elemento-core). The
easiest way to use it is to import the BOM:

```xml
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.jboss.elemento</groupId>
            <artifactId>elemento-bom</artifactId>
            <version>2.6.0</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>
```

Then add the dependency that matches your stack. For GWT, use

```xml
<dependency>
    <groupId>org.jboss.elemento</groupId>
    <artifactId>elemento-core</artifactId>
    <type>gwt-lib</type>
</dependency>
```

For J2CL, use

```xml
<dependency>
    <groupId>org.jboss.elemento</groupId>
    <artifactId>elemento-core</artifactId>
</dependency>
```

If you're using GWT, inherit from `org.jboss.elemento.Core`:

```xml
<module>
    <inherits name="org.jboss.elemento.Core"/>
</module>
```

## Modules

Elemento is split into several modules. Add only the ones you need. The BOM manages their versions, so you can leave out
`<version>`. The graph below shows how the modules depend on each other and on third-party libraries:

![Elemento module dependencies](/dependency-graph.png)

- `elemento-core`: the [builder API](builder-api.md), [event handlers](event-handlers.md), [DOM helpers](dom.md) and
  more. It depends on `elemento-logger`.
- `elemento-svg` and `elemento-mathml`: builders for [SVG](svg.md) and [MathML](mathml.md) elements, built on top of
  `elemento-core`.
- `elemento-router`: a [router](router.md) for single-page applications, built on top of `elemento-core`.
- `elemento-logger`, `elemento-flow`, `elemento-intl`: standalone modules for [logging](logger.md),
  [async flows](flow.md) and the [Intl API](intl.md). They depend only on Elemental2.
- `elemento-safehtml`: [HTML sanitization](safehtml.md).
- `elemento-i18n`: [message bundles](i18n.md), built on top of `elemento-intl`, `elemento-logger` and
  `elemento-safehtml`.
